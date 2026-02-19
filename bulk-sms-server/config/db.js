const sql = require("mssql");
require("dotenv").config();

const config = {
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  server: process.env.DB_SERVER,
  database: process.env.DB_NAME,
  pool: {
    max: 20,
    min: 0,
    idleTimeoutMillis: 30000
  },
   options: {
    encrypt: true,
    trustServerCertificate: true
  },
  requestTimeout: 60000
};

const pool = new sql.ConnectionPool(config);
const poolConnect = pool.connect(); // just export promise

pool.on("error", err => {
  console.error("SQL ERROR:", err);
});

module.exports = { sql, pool, poolConnect };




