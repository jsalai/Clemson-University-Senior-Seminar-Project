import db from '../../../lib/db';

export default async function handler(req, res) {
  const sponsorParam = req.query.sponsor_id;
  const sponsorId = sponsorParam ? parseInt(sponsorParam, 10) : null;
  const params = [];
  let where = '';

  if (sponsorId) {
    where = 'WHERE da.sponsor_id = ?';
    params.push(sponsorId);
  }

  try {
    const [apps] = await db.execute(
      `
      SELECT
        da.id             AS id,
        u.username        AS driver_name,
        s.name            AS sponsor_name,
        da.name           AS name,
        da.reason         AS reason,
        da.status         AS status,
        da.created_at     AS applied_at
      FROM Driver_Application AS da
      JOIN \`User\`         AS u ON da.user_id    = u.user_id
      LEFT JOIN Sponsor    AS s  ON da.sponsor_id = s.sponsor_id
      ${where}
      ORDER BY da.created_at DESC
      `,
      params
    );

    let orphan = [];
    if (sponsorId) {
      const [rows] = await db.execute(
        `
        SELECT
          u.user_id         AS id,
          u.username        AS driver_name,
          s.name            AS sponsor_name,
          u.username        AS name,
          'Created by sponsor' AS reason,
          'Pending'         AS status,
          u.created_at      AS applied_at
        FROM \`User\`           AS u
        JOIN Sponsor           AS s ON u.sponsor_id = s.sponsor_id
        LEFT JOIN Driver_Application AS da
          ON da.user_id    = u.user_id
          AND da.sponsor_id = ?
        WHERE u.role = 'driver'
          AND u.sponsor_id = ?
          AND da.id IS NULL
        ORDER BY u.created_at DESC
        `,
        [sponsorId, sponsorId]
      );
      orphan = rows;
    }

    return res.status(200).json([...apps, ...orphan]);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Database error' });
  }
}

