import db from "../../../lib/db";

export default async function handler(req, res) {
  if (req.method === "GET") {
    const { role } = req.query;

    try {
      let sql;
      let params = [];

      if (role === 'driver') {
        sql = `
          SELECT u.user_id, u.username, u.email, u.role, COALESCE(pb.current_points, 0) AS points
          FROM User u
          LEFT JOIN Points_Balance pb ON u.user_id = pb.user_id
          WHERE u.role = ?
        `;
        params.push(role);
      } else {
        sql = `SELECT user_id, username, email, role FROM User WHERE role = ?`;
        params.push(role);
      }

      const [rows] = await db.execute(sql, params);
      return res.status(200).json(rows);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: err.message });
    }
  }

  res.setHeader("Allow", ["GET"]);
  res.status(405).end(`Method ${req.method} Not Allowed`);
}

