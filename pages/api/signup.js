import mysql from "mysql2/promise";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  const { username, password, email, role } = req.body; // ✅ Ensure role is included

  if (!username || !password || !email || !role) {
    return res.status(400).json({ error: "All fields are required." });
  }

  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
    });

    // ✅ Insert role directly, without relying on a default value
    await connection.execute(
      "INSERT INTO User (username, password, email, role) VALUES (?, ?, ?, ?)",
      [username, password, email, role]
    );

    connection.end();
    res.status(201).json({ success: true, message: "User registered successfully!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error. Please try again later." });
  }
}

