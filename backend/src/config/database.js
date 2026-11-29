const { Pool } = require("pg");
const fs = require("fs");
const path = require("path");

require("dotenv").config();

const caCert = process.env.DB_CA_CERT
  ? process.env.DB_CA_CERT.replace(/\\n/g, "\n")
  : fs.readFileSync(
      path.resolve(__dirname, "../../", process.env.DB_CA_PATH),
      "utf8",
    );

const pool = new Pool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  ssl: {
    rejectUnauthorized: true,
    ca: caCert,
  },
});

module.exports = pool;
