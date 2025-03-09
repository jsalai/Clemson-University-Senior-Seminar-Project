import mysql from "mysql2/promise";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method Not Allowed" });
  }

  const { email, password } = req.body;
  console.log("Received Data:", { email, password });

  if (!email && !password) {
    return res.status(400).json({ message: "No changes detected" });
  }

  try {
    // 1. Connect to the database using environment variables
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST, // Uses the real host from .env.local
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      port: process.env.DB_PORT ? Number(process.env.DB_PORT) : 3306,
    });

    // 2. Build the SQL query
    const updates = [];
    const values = [];

    if (email) {
      updates.push("email = ?");
      values.push(email);
    }
    if (password) {
      updates.push("password = ?");
      values.push(password);
    }

    if (updates.length === 0) {
      return res.status(400).json({ message: "No changes detected" });
    }

    // Example: Assume userId is stored in session (change this accordingly)
    const userId = 3; // Replace with actual user ID
    values.push(userId);

    const query = `UPDATE User SET ${updates.join(", ")} WHERE user_id = ?`;
    console.log("Executing SQL:", query, values);

    // 3. Execute query
    const [result] = await connection.execute(query, values);
    await connection.end();

    // 4. Confirm update success
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "User not found or no changes" });
    }

    return res.status(200).json({ message: "Profile updated successfully!" });
  } catch (error) {
    console.error("Database update error:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

