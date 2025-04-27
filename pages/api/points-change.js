// pages/api/points-change.js
import mysql from 'mysql2/promise';

export default async function handler(req, res) {
  const { userId } = req.query;
  if (!userId) {
    return res.status(400).json({ error: 'Missing userId' });
  }

  // create connection using your DB_* env vars
  const connection = await mysql.createConnection({
    host:     process.env.DB_HOST,
    user:     process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port:     3306,
  });

  try {
    const [rows] = await connection.execute(
      `SELECT
         point_change_id,
         DATE_FORMAT(change_date, '%Y-%m-%d') AS date,
         DATE_FORMAT(change_date, '%H:%i:%s') AS time,
         reason,
         change_type,
         points_added,
         points_after
       FROM Points_Change
       WHERE user_id = ?
       ORDER BY change_date DESC`,
      [userId]
    );

    const formatted = rows.map((r) => ({
      id:     r.point_change_id,
      date:   r.date,
      time:   r.time,
      reason: r.reason,
      change: (r.change_type === 'addition' ? '+' : '−') + r.points_added,
      after:  r.points_after,
    }));

    res.status(200).json(formatted);
  } catch (error) {
    console.error('DB error:', error);
    res.status(500).json({ error: 'Database query failed' });
  } finally {
    await connection.end();
  }
}

