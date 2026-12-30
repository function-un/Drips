
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");
const multer = require("multer");
const cloudinary = require("cloudinary").v2;

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only image files are allowed"));
    }
  }
});

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
//app.use(express.static("public"));
app.use(express.static(__dirname));

const db = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

app.get("/api/test-db", async (req, res) => {
  try {
    const result = await db.query("SELECT version()");
    res.json({
      success: true,
      message: "DRIPZ database connected",
      version: result.rows[0].version
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Database connection failed" });
  }
});


db.query(`
  CREATE TABLE IF NOT EXISTS products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL,
    price NUMERIC(12, 2) NOT NULL,
    description TEXT,
    images JSONB DEFAULT '[]',
    colors JSONB DEFAULT '[]',
    sizes JSONB DEFAULT '[]',
    available BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  )
`)
.then(() => console.log("DRIPZ products table ready"))
.catch(error => console.error("Table creation failed:", error));



app.post("/api/upload", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: "Select an image" });
    }

    const result = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        { folder: "dripz/products" },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        }
      );

      stream.end(req.file.buffer);
    });

    res.json({
      success: true,
      url: result.secure_url,
      public_id: result.public_id
    });

  } catch (error) {
    console.error("Upload error:", error);
    res.status(500).json({ success: false, message: "Image upload failed" });
  }
});


db.query(`
  ALTER TABLE products
  ADD COLUMN IF NOT EXISTS image TEXT,
  ADD COLUMN IF NOT EXISTS tag VARCHAR(100)
`)
.then(() => console.log("DRIPZ product fields ready"))
.catch(error => console.error(error));


// GET ALL PRODUCTS
app.get("/api/products", async (req, res) => {
  try {
    const result = await db.query(
      "SELECT * FROM products ORDER BY id DESC"
    );

    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Could not load products" });
  }
});

// ADD PRODUCT
app.post("/api/products", async (req, res) => {
  try {
    const {
      name, category, price, description,
      image, tag, colors, sizes
    } = req.body;

    if (!name || !category || price === undefined || !image) {
      return res.status(400).json({
        message: "Name, category, price and image are required"
      });
    }

    const result = await db.query(
      `INSERT INTO products
       (name, category, price, description, image, tag, colors, sizes)
       VALUES ($1,$2,$3,$4,$5,$6,$7::jsonb,$8::jsonb)
       RETURNING *`,
      [
        name,
        category,
        price,
        description || "",
        image,
        tag || "",
        JSON.stringify(colors || []),
        JSON.stringify(sizes || [])
      ]
    );

    res.status(201).json({
      success: true,
      product: result.rows[0]
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Could not add product" });
  }
});

// EDIT PRODUCT
app.put("/api/products/:id", async (req, res) => {
  try {
    const {
      name, category, price, description,
      image, tag, colors, sizes, available
    } = req.body;

    const result = await db.query(
      `UPDATE products SET
       name=$1, category=$2, price=$3, description=$4,
       image=$5, tag=$6, colors=$7::jsonb,
       sizes=$8::jsonb, available=$9
       WHERE id=$10
       RETURNING *`,
      [
        name,
        category,
        price,
        description || "",
        image,
        tag || "",
        JSON.stringify(colors || []),
        JSON.stringify(sizes || []),
        available !== false,
        req.params.id
      ]
    );

    if (!result.rows.length) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({ success: true, product: result.rows[0] });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Could not update product" });
  }
});

// DELETE PRODUCT
app.delete("/api/products/:id", async (req, res) => {
  try {
    const result = await db.query(
      "DELETE FROM products WHERE id=$1 RETURNING id",
      [req.params.id]
    );

    if (!result.rows.length) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({ success: true, message: "Product deleted" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Could not delete product" });
  }
});


db.query(`
  CREATE TABLE IF NOT EXISTS orders (
    id SERIAL PRIMARY KEY,
    customer_name VARCHAR(255) NOT NULL,
    customer_email VARCHAR(255) NOT NULL,
    customer_phone VARCHAR(50) NOT NULL,
    delivery_address TEXT NOT NULL,
    items JSONB NOT NULL,
    total_amount NUMERIC(12, 2) NOT NULL,
    payment_method VARCHAR(30) NOT NULL,
    payment_status VARCHAR(30) DEFAULT 'pending',
    order_status VARCHAR(30) DEFAULT 'pending',
    paystack_reference VARCHAR(255) UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  )
`)
.then(() => console.log("DRIPZ orders table ready"))
.catch(error => console.error("Orders table creation failed:", error));

const crypto = require("crypto");

// Create an order and calculate its total from Neon
async function createOrder(req, res, paymentMethod) {
  try {
    const { name, email, phone, address, items } = req.body;

    if (!name || !email || !phone || !address ||
        !Array.isArray(items) || !items.length) {
      return res.status(400).json({
        success: false,
        message: "Complete all checkout fields."
      });
    }

    let total = 0;
    const verifiedItems = [];

    for (const item of items) {
      const result = await db.query(
        "SELECT * FROM products WHERE id=$1 AND available=true",
        [item.id]
      );

      if (!result.rows.length) {
        return res.status(400).json({
          success: false,
          message: "A product is unavailable."
        });
      }

      const product = result.rows[0];
      const quantity = Number(item.quantity);

      if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
        return res.status(400).json({
          success: false,
          message: "Invalid product quantity."
        });
      }

      total += Number(product.price) * quantity;

      verifiedItems.push({
        id: product.id,
        name: product.name,
        price: Number(product.price),
        size: item.size,
        color: item.color || "",
        quantity
      });
    }

    const reference = "DRIPZ-" + crypto.randomUUID();

    const result = await db.query(
      `INSERT INTO orders
       (customer_name, customer_email, customer_phone,
        delivery_address, items, total_amount,
        payment_method, paystack_reference)
       VALUES ($1,$2,$3,$4,$5::jsonb,$6,$7,$8)
       RETURNING id`,
      [
        name,
        email,
        phone,
        address,
        JSON.stringify(verifiedItems),
        total,
        paymentMethod,
        reference
      ]
    );

    return { orderId: result.rows[0].id, total, reference, email };

  } catch (error) {
    console.error("Order creation error:", error);
    return res.status(500).json({
      success: false,
      message: "Could not create order."
    });
  }
}

// PAY ON DELIVERY
app.post("/api/orders/pay-on-delivery", async (req, res) => {
  const order = await createOrder(req, res, "pay_on_delivery");
  if (!order || res.headersSent) return;

  res.json({
    success: true,
    message: "Order placed successfully.",
    orderId: order.orderId
  });
});

// INITIALIZE PAYSTACK
app.post("/api/paystack/initialize", async (req, res) => {
  const order = await createOrder(req, res, "paystack");
  if (!order || res.headersSent) return;

  try {
    const response = await fetch(
      "https://api.paystack.co/transaction/initialize",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email: order.email,
          amount: Math.round(order.total * 100),
          reference: order.reference,
          callback_url: "https://dripz.onrender.com/payment-callback.html"
        })
      }
    );

    const data = await response.json();

    if (!data.status) {
      throw new Error(data.message || "Paystack initialization failed");
    }

    res.json({
      success: true,
      authorization_url: data.data.authorization_url,
      reference: order.reference
    });

  } catch (error) {
    console.error("Paystack initialization error:", error);

    await db.query(
      "UPDATE orders SET payment_status='failed' WHERE id=$1",
      [order.orderId]
    );

    res.status(500).json({
      success: false,
      message: "Could not initialize payment."
    });
  }
});

// VERIFY PAYSTACK PAYMENT
app.post("/api/paystack/verify", async (req, res) => {
  try {
    const { reference } = req.body;

    if (!reference) {
      return res.status(400).json({
        success: false,
        message: "Payment reference is required."
      });
    }

    const orderResult = await db.query(
      "SELECT * FROM orders WHERE paystack_reference=$1",
      [reference]
    );

    if (!orderResult.rows.length) {
      return res.status(404).json({
        success: false,
        message: "Order not found."
      });
    }

    const order = orderResult.rows[0];

    if (order.payment_status === "success") {
      return res.json({ success: true, message: "Payment already verified." });
    }

    const response = await fetch(
      `https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`
        }
      }
    );

    const data = await response.json();

    if (
      !data.status ||
      data.data.status !== "success" ||
      data.data.currency !== "NGN" ||
      Number(data.data.amount) !== Math.round(Number(order.total_amount) * 100)
    ) {
      return res.status(400).json({
        success: false,
        message: "Payment could not be verified."
      });
    }

    await db.query(
      `UPDATE orders
       SET payment_status='success', order_status='confirmed'
       WHERE id=$1`,
      [order.id]
    );

    res.json({
      success: true,
      message: "Payment verified successfully."
    });

  } catch (error) {
    console.error("Payment verification error:", error);
    res.status(500).json({
      success: false,
      message: "Payment verification failed."
    });
  }
});

app.listen(process.env.PORT || 3000, () => {
  console.log(`DRIPZ server running on port ${process.env.PORT || 3000}`);
});