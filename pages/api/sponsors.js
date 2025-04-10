// pages/api/sponsors.js
import { db } from '../../lib/db'; // Adjust this to match your DB connection setup

export default async function handler(req, res) {
  try {
    const sponsors = await db.query("SELECT * FROM Sponsor");

    if (sponsors.length === 0) {
      return res.status(404).json({ error: "No sponsors found" });
    }

    res.status(200).json(sponsors);
  } catch (err) {
    console.error('Error fetching sponsors:', err);
    res.status(500).json({ error: "Internal Server Error" });
  }
}

