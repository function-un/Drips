
require("dotenv").config();

const { Pool } = require("pg");
const products = require("./product.js");

const db = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

async function importProducts() {
  const client = await db.connect();

  try {
    await client.query("BEGIN");

    let imported = 0;
    let skipped = 0;

    for (const product of products) {
      const result = await client.query(
        `INSERT INTO products
        (id, name, category, price, description, image, tag, colors, sizes)
        VALUES ($1,$2,$3,$4,$5,$6,$7,$8::jsonb,$9::jsonb)
        ON CONFLICT (id) DO NOTHING
        RETURNING id`,
        [
          product.id,
          product.name,
          product.category,
          product.price,
          "",
          product.image,
          product.tag || "",
          JSON.stringify(product.colors || []),
          JSON.stringify(product.sizes || [])
        ]
      );

      if (result.rowCount) {
        imported++;
      } else {
        skipped++;
      }
    }

    await client.query(`
      SELECT setval(
        pg_get_serial_sequence('products', 'id'),
        GREATEST(COALESCE((SELECT MAX(id) FROM products), 1), 1)
      )
    `);

    await client.query("COMMIT");

    console.log("DRIPZ IMPORT COMPLETE");
    console.log("Imported:", imported);
    console.log("Skipped:", skipped);

  } catch (error) {
    await client.query("ROLLBACK");
    console.error("Import failed:", error);
  } finally {
    client.release();
    await db.end();
  }
}

importProducts();
