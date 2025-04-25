// pages/api/users/index.js

import { db } from "../../../lib/db";

export default async function handler(req, res) {
  if (req.method === "GET") {
    const { search } = req.query;
    let sql = `
      SELECT user_id, username, email, role, sponsor_id
        FROM User`;
    const params = [];

    if (search) {
      sql += ` WHERE username LIKE ? OR email LIKE ?`;
      params.push(`%${search}%`, `%${search}%`);
    }

    try {
      const [rows] = await db.execute(sql, params);
      return res.json(rows);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: err.message });
    }
  }

  res.setHeader("Allow", ["GET"]);
  res.status(405).end(`Method ${req.method} Not Allowed`);
}

