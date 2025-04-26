// pages/api/users/[user_id].js
import db from "../../../lib/db";
import bcrypt from 'bcrypt';

export default async function handler(req, res) {
  const { user_id } = req.query;

  if (req.method === "PUT") {
    const { username, email, password, points } = req.body;

    try {
      if (password) {
        const hashedPassword = await bcrypt.hash(password, 10);
        await db.execute(
          `UPDATE User SET username=?, email=?, password=? WHERE user_id=?`,
          [username, email, hashedPassword, user_id]
        );
      } else {
        await db.execute(
          `UPDATE User SET username=?, email=? WHERE user_id=?`,
          [username, email, user_id]
        );
      }

      // Update points separately if driver
      if (points !== undefined) {
        await db.execute(
          `INSERT INTO Points_Balance (user_id, current_points) VALUES (?, ?) 
           ON DUPLICATE KEY UPDATE current_points = ?`,
          [user_id, points, points]
        );
      }

      return res.status(200).json({ success: true });
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: err.message });
    }
  }

  res.setHeader("Allow", ["PUT"]);
  res.status(405).end(`Method ${req.method} Not Allowed`);
}

