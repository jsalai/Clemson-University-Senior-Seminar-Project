// pages/api/driver-sponsors.js
import db from '../../lib/db';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', ['GET']);
    return res.status(405).end(`Method ${req.method} Not Allowed`);
  }

  const raw = req.query.sponsor_id;
  if (!raw) {
    return res.status(400).json({ error: 'Missing sponsor_id' });
  }
  const sponsorId = parseInt(raw, 10);
  if (Number.isNaN(sponsorId)) {
    return res.status(400).json({ error: 'Invalid sponsor_id' });
  }

  try {
    const [rows] = await db.execute(
      `SELECT 
         u.user_id,
         u.username,
         IFNULL(pb.current_points, 0) AS current_points
       FROM \`User\` AS u
       LEFT JOIN Points_Balance AS pb
         ON u.user_id = pb.user_id
       WHERE u.role = 'driver'
         AND u.sponsor_id = ?
       ORDER BY u.username`,
      [sponsorId]
    );

    return res.status(200).json(rows);
  } catch (err) {
    console.error('API /api/driver-sponsors error:', err);
    return res.status(500).json({ error: 'Database error' });
  }
}

