import mysql from "mysql2/promise";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method Not Allowed" });
  }

  const { username, email, password } = req.body;
  console.log("Received Data:", { username, email, password });

  if (!username && !email && !password) {
    return res.status(400).json({ message: "No changes detected" });
  }

  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      port: process.env.DB_PORT ? Number(process.env.DB_PORT) : 3306,
    });

    const updates = [];
    const values = [];

    if (username) {
      updates.push("username = ?");
      values.push(username);
    }

    if (email) {
      updates.push("email = ?");
      values.push(email);
    }

    if (password) {
      updates.push("password = ?");
      values.push(password); // Assume hash already if needed
    }

    if (updates.length === 0) {
      return res.status(400).json({ message: "No valid fields to update" });
    }

    // Replace with actual session-based user ID retrieval
    const userId = 3; // Temporary for dev
    values.push(userId);

    const query = `UPDATE User SET ${updates.join(", ")} WHERE user_id = ?`;
    console.log("Executing SQL:", query, values);

    const [result] = await connection.execute(query, values);
    await connection.end();

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "User not found or no changes made" });
    }

    return res.status(200).json({ message: "Profile updated successfully!" });
  } catch (error) {
    console.error("Database update error:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
}

