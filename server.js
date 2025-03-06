require('dotenv').config();
const express = require("express");
const mysql = require("mysql");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());

// MySQL connection
/*const db = mysql.createConnection({
  host: process.env.DB_HOST,  
  user: process.env.DB_USER,  
  password: process.env.DB_PASS,  
  database: process.env.DB_NAME,  
});
*/
const db = mysql.createConnection({
  host: process.env.DB_HOST,  
  user: process.env.DB_USER,  
  password: process.env.DB_PASS,  
  database: process.env.DB_NAME,  
});

db.connect(err => {
  if (err) {
    console.error("Database connection error:", err);
  } else {
    console.log("Connected to AWS RDS!");
  }
});


// Serve a simple webpage that fetches data from MySQL
app.get("/", (req, res) => {
    db.query("SELECT NOW() AS current_time", (err, results) => {
      if (err) {
        res.setHeader("Content-Type", "text/html");
        return res.send(`
          <h1 style="color: red;">Database Connection Failed</h1>
          <p>Error: ${err.message}</p>
        `);
      }

      res.setHeader("Content-Type", "text/html");
      res.status(200).send(`
        <h1 style="color: green;">Connected to Database!</h1>
        <p>Server Time: ${results[0].current_time}</p>
      `);
    });
});
  
app.listen(3000, '0.0.0.0', () => {
  console.log("Server running on port 3000");
});

      
