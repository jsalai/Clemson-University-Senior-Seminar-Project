// pages/api/driver-applications/index.js
import { db } from '../../../lib/db';

export default async function handler(req, res) {
  // GET /api/driver-applications?sponsor_id=…
  if (req.method === 'GET') {
    const sponsorId = parseInt(req.query.sponsor_id, 10);
    let sql, params;

    if (sponsorId) {
      // Sponsor view: only your own applications
      sql = `
        SELECT da.id, da.info, da.status, da.reason,
               u.username AS driver_name
        FROM Driver_Application da
        JOIN User u ON da.user_id = u.user_id
        WHERE da.sponsor_id = ?
        ORDER BY da.created_at DESC
      `;
      params = [sponsorId];
    } else {
      // Admin view: all applications + sponsor names
      sql = `
        SELECT da.id, da.info, da.status, da.reason,
               u.username   AS driver_name,
               s.name       AS sponsor_name
        FROM Driver_Application da
        JOIN User u    ON da.user_id    = u.user_id
        JOIN Sponsor s ON da.sponsor_id = s.sponsor_id
        ORDER BY da.created_at DESC
      `;
      params = [];
    }

    try {
      const [rows] = await db.execute(sql, params);
      const apps = rows.map(r => ({
        ...r,
        info: typeof r.info === 'string' ? JSON.parse(r.info) : r.info
      }));
      return res.status(200).json(apps);
    } catch (err) {
      console.error('/api/driver-applications GET error', err);
      return res.status(500).json({ error: err.message });
    }
  }

  // POST /api/driver-applications
  // create a new application (driver side)
  if (req.method === 'POST') {
    const { user_id, sponsorId, info } = req.body;
    try {
      const [result] = await db.execute(
        `INSERT INTO Driver_Application (user_id, sponsor_id, info)
         VALUES (?, ?, ?)`,
        [user_id, sponsorId, JSON.stringify(info)]
      );
      return res.status(201).json({ applicationId: result.insertId });
    } catch (err) {
      console.error('/api/driver-applications POST error', err);
      return res.status(500).json({ error: err.message });
    }
  }

  // anything else is not allowed
  res.setHeader('Allow', ['GET', 'POST']);
  res.status(405).end(`Method ${req.method} Not Allowed`);
}

