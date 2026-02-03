require("dotenv").config();
const { Pool } = require("pg");

const pool = new Pool({
  host: "localhost",
  user: "postgres",
  database: "freelance_time_tracker",
  password: process.env.DB_PASSWORD,
  port: 5433,
});

module.exports = {
  pool,
};
