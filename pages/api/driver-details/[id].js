// pages/api/driver-details/[id].js
import { db } from "../../../lib/db"; // Ensure the path to the db file is correct

export default async function handler(req, res) {
  const { id } = req.query; // Get the driver's ID from the query parameters

  if (req.method === "GET") {
    try {
      // Query to fetch driver details by user_id
      const [driver] = await db.query("SELECT * FROM User WHERE user_id = ?", [id]);

      if (!driver) {
        return res.status(404).json({ error: "Driver not found" });
      }

      // Respond with the driver data
      res.status(200).json(driver[0]);
    } catch (error) {
      console.error("Error fetching driver data:", error);
      res.status(500).json({ error: "Failed to fetch driver" });
    }
  } else {
    // If the method is not GET, respond with Method Not Allowed
    res.status(405).json({ error: "Method Not Allowed" });
  }
}

