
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


app.listen(process.env.PORT || 3000, () => {
  console.log(`DRIPZ server running on port ${process.env.PORT || 3000}`);
});