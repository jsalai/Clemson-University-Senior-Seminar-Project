// pages/api/driver-sponsors.js
import { db } from "../../lib/db";

export default async function handler(req, res) {
  if (req.method !== "GET") return res.status(405).end();

  const userId = parseInt(req.query.user_id, 10);
  if (!userId) return res.status(400).json({ error: "Missing user_id" });

  try {
    const [rows] = await db.execute(
      `SELECT s.sponsor_id, s.name, s.contact_email, s.contact_phone
         FROM Sponsor s
         JOIN Driver_Application da 
           ON da.sponsor_id = s.sponsor_id
         WHERE da.user_id = ?
           AND da.status = 'accepted'`,
      [userId]
    );
    return res.status(200).json(rows);
  } catch (err) {
    console.error("[driver-sponsors]", err);
    return res.status(500).json({ error: err.message });
  }
}

