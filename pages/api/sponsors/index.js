// pages/api/sponsors/index.js

import db from '../../../lib/db';    // ← default import, not { db }

export default async function handler(req, res) {
  if (req.method === 'GET') {
    try {
      const [rows] = await db.execute(
        `SELECT 
           sponsor_id AS sponsor_id, 
           name, 
           contact_email, 
           contact_phone 
         FROM Sponsor`
      );
      return res.status(200).json(rows);
    } catch (err) {
      console.error('API /api/sponsors GET error:', err);
      return res.status(500).json({ error: 'Could not load sponsors' });
    }
  }

  // (If you still need POST, leave it here; otherwise just respond 405)
  if (req.method === 'POST') {
    // … your existing POST handler …
  }

  res.setHeader('Allow', ['GET', 'POST']);
  res.status(405).end(`Method ${req.method} Not Allowed`);
}

