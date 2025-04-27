import db from "../../../lib/db";

export default async function handler(req, res) {
  if (req.method === "POST") {
    const { username, email, password, sponsorId } = req.body;

    if (!username || !email || !password || !sponsorId) {
      return res.status(400).json({ error: "Missing fields" });
    }

    try {
      const [result] = await db.execute(
        `INSERT INTO User (username, email, password, role, sponsor_id)
         VALUES (?, ?, ?, 'driver', ?)`,
        [username, email, password, sponsorId]
      );
      return res.status(201).json({ driverId: result.insertId });
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: err.message });
    }
  }

  res.setHeader("Allow", ["POST"]);
  res.status(405).end(`Method ${req.method} Not Allowed`);
}

