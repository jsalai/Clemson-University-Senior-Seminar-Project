import mysql from "mysql2/promise";

const db = mysql.createPool({
  host: process.env.DB_HOST,       // Ensure these environment variables are set
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

export { db };

