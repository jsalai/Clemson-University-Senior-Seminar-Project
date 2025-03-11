import mysql from "mysql2/promise";
import { serialize } from "cookie";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  const { username, password } = req.body;
  const { DB_HOST, DB_USER, DB_PASSWORD, DB_NAME } = process.env;

  try {
    const connection = await mysql.createConnection({
      host: DB_HOST,
      user: DB_USER,
      password: DB_PASSWORD,
      database: DB_NAME,
    });

    const [rows] = await connection.execute(
      "SELECT * FROM User WHERE username = ? AND password = ?",
      [username, password]
    );

    await connection.end();

    if (rows.length === 0) {
      return res.status(401).json({ error: "Invalid username or password" });
    }

    const user = rows[0];

    res.setHeader("Set-Cookie", serialize("session", JSON.stringify(user), {
      path: "/",
      httpOnly: true,
      maxAge: 60 * 60 * 24,
    }));

    return res.status(200).json({ success: true, user });

  } catch (error) {
    console.error("Database error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}


