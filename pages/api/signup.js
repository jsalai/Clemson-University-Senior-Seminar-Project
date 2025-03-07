import mysql from 'mysql2/promise';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { username, password, email, role } = req.body;

  if (!username || !password || !email || !role) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  try {
    const db = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
    });

    // Insert into User table
    const [userResult] = await db.execute(
      `INSERT INTO User (username, password, email, user_type) VALUES (?, ?, ?, ?)`,
      [username, password, email, 'sponsor_user']
    );

    const sponsor_user_id = userResult.insertId;

    // Automatically assign sponsor_id (increment by 1 from max)
    const [lastSponsor] = await db.execute(`SELECT MAX(sponsor_id) AS last_id FROM Sponsor`);
    const newSponsorId = lastSponsor[0].last_id ? lastSponsor[0].last_id + 1 : 1;

    // Insert into Sponsor table
    await db.execute(`INSERT INTO Sponsor (sponsor_id, name, contact_email) VALUES (?, ?, ?)`, [newSponsorId, username, email]);

    // Insert into Sponsor_User table
    await db.execute(
      `INSERT INTO Sponsor_User (sponsor_user_id, sponsor_id, role) VALUES (?, ?, ?)`,
      [sponsor_user_id, newSponsorId, role]
    );

    await db.end();
    res.status(201).json({ message: 'Sponsor user created successfully!' });
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
}

