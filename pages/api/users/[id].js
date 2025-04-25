// pages/api/users/[id].js

import { db } from "../../../lib/db";

export default async function handler(req, res) {
  const id = parseInt(req.query.id, 10);
  if (req.method === "PATCH") {
    const { role, sponsor_id } = req.body;
    const updates = [];
    const params  = [];

    if (role) {
      updates.push("role = ?");
      params.push(role);
    }
    if ("sponsor_id" in req.body) {
      updates.push("sponsor_id = ?");
      params.push(sponsor_id || null);
    }
    if (updates.length === 0) {
      return res.status(400).json({ error: "No fields to update" });
    }

    const sql = `UPDATE User SET ${updates.join(", ")} WHERE user_id = ?`;
    params.push(id);

    try {
      const [result] = await db.execute(sql, params);
      if (result.affectedRows === 0) {
        return res.status(404).json({ error: "User not found" });
      }
      return res.json({ updated: true });
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: err.message });
    }
  }

  res.setHeader("Allow", ["PATCH"]);
  res.status(405).end(`Method ${req.method} Not Allowed`);
}

