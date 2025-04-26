// pages/api/driver-applications/index.js

import db from '../../../lib/db';    // ← default import, not { db }

export default async function handler(req, res) {
  const sponsorParam = req.query.sponsor_id;
  let sql = `
    SELECT 
      da.id,
      u.username       AS driver_name,
      s.name           AS sponsor_name,
      JSON_OBJECT(
        'username', u.username,
        'email',    u.email
      )                 AS info,
      da.reason,
      da.status,
      da.created_at    AS applied_at
    FROM Driver_Application AS da
    JOIN \`User\`         AS u ON da.user_id = u.user_id
    LEFT JOIN Sponsor    AS s ON da.sponsor_id = s.sponsor_id
  `;
  const params = [];

  // only filter when sponsor_id is provided
  if (sponsorParam) {
    sql += ' WHERE da.sponsor_id = ?';
    params.push(parseInt(sponsorParam, 10));
  }

  sql += ' ORDER BY da.created_at DESC';

  try {
    const [rows] = await db.execute(sql, params);
    const apps = rows.map((r) => ({
      id:           r.id,
      driver_name:  r.driver_name,
      sponsor_name: r.sponsor_name,
      info:         typeof r.info === 'string' ? JSON.parse(r.info) : r.info,
      reason:       r.reason,
      status:       r.status,
      applied_at:   r.applied_at,
    }));
    return res.status(200).json(apps);
  } catch (err) {
    console.error('DB error in /api/driver-applications:', err);
    return res.status(500).json({ error: 'Database error' });
  }
}

