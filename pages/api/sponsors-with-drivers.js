import db from "../../lib/db"; // ✅ fixed path!

export default async function handler(req, res) {
  if (req.method === "GET") {
    try {
      const [rows] = await db.execute(`
        SELECT
          s.sponsor_id,
          s.name AS sponsor_name,
          u.user_id,
          u.username
        FROM Sponsor s
        LEFT JOIN User u ON s.sponsor_id = u.sponsor_id
        WHERE u.role = 'driver' OR u.role IS NULL
        ORDER BY s.name, u.username;
      `);

      const sponsorMap = {};

      for (const row of rows) {
        if (!row.sponsor_id) continue;
        if (!sponsorMap[row.sponsor_id]) {
          sponsorMap[row.sponsor_id] = {
            sponsor_id: row.sponsor_id,
            sponsor_name: row.sponsor_name,
            drivers: [],
          };
        }
        if (row.user_id) {
          sponsorMap[row.sponsor_id].drivers.push({
            user_id: row.user_id,
            username: row.username,
          });
        }
      }

      res.status(200).json(Object.values(sponsorMap));
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Failed to load sponsors and drivers" });
    }
  } else {
    res.setHeader("Allow", ["GET"]);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}

