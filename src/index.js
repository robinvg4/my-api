const express = require("express");
const { Pool } = require("pg");

const app = express();
const port = process.env.PORT || 3000;

const pool = new Pool({
  host: "db",
  port: 5432,
  user: process.env.POSTGRES_USER,
  password: process.env.POSTGRES_PASSWORD,
  database: process.env.POSTGRES_DB,
});

app.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW() as now");
    res.json({
      message: "App werkt",
      database: "Verbonden met Postgres",
      time: result.rows[0].now,
    });
  } catch (error) {
    res.status(500).json({
      message: "App werkt, maar database connectie faalde",
      error: error.message,
    });
  }
});

app.listen(port, () => {
  console.log(`App running on port ${port}`);
});
