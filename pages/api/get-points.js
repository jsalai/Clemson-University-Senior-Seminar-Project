import mysql from "mysql2/promise";

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,  // Limits the number of connections
  queueLimit: 0
});

export default async function handler(req, res) {
  try {
    const [rows] = await pool.execute(
      `SELECT 
         (SELECT points_after FROM Points_Change WHERE user_id = ? ORDER BY change_date DESC LIMIT 1) AS totalPoints,
         (SELECT SUM(points_added) FROM Points_Change WHERE user_id = ? AND change_type = 'addition' AND change_date >= DATE_SUB(NOW(), INTERVAL 1 MONTH)) AS earnedThisMonth,
         (SELECT SUM(points_added) FROM Points_Change WHERE user_id = ? AND change_type = 'deduction') AS pointsDeducted,
         (SELECT SUM(points_added) FROM Points_Change WHERE user_id = ? AND change_type = 'deduction' AND change_date >= DATE_SUB(NOW(), INTERVAL 1 MONTH)) AS pointsSpent,
         (SELECT SUM(points_added) FROM Points_Change WHERE user_id = ?) AS availablePoints`,
      [req.query.user_id, req.query.user_id, req.query.user_id, req.query.user_id, req.query.user_id]
    );

    res.status(200).json(rows[0]);
  } catch (error) {
    console.error("Database connection error:", error);
    res.status(500).json({ error: "Failed to connect to database" });
  }
}

