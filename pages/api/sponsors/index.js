// pages/api/sponsors/index.js

import { db } from "../../../lib/db";

export default async function handler(req, res) {
  if (req.method === "GET") {
    const [rows] = await db.execute(
      "SELECT sponsor_id, name, contact_email, contact_phone FROM Sponsor"
    );
    return res.json(rows);
  }

  if (req.method === "POST") {
    const { name, contact_email, contact_phone } = req.body;
    if (!name) {
      return res.status(400).json({ error: "Name is required" });
    }
    try {
      const [result] = await db.execute(
        `INSERT INTO Sponsor (name, contact_email, contact_phone)
         VALUES (?, ?, ?)`,
        [name, contact_email || null, contact_phone || null]
      );
      return res.status(201).json({ sponsorId: result.insertId });
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: err.message });
    }
  }

  res.setHeader("Allow", ["GET", "POST"]);
  res.status(405).end(`Method ${req.method} Not Allowed`);
}

