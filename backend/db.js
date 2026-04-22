const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "strabismus_db",
  password: "28102004", // ใส่ของคุณ
  port: 5432,
});

module.exports = pool;
