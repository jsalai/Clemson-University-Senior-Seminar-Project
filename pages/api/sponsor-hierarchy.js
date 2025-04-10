import { db } from '../../lib/db';

export default async function handler(req, res) {
  try {
    // Get all sponsors
    const [sponsors] = await db.query(`
      SELECT sponsor_id, name, contact_email, contact_phone
      FROM Sponsor
    `);

    // Get all drivers with their sponsor info
    const [drivers] = await db.query(`
      SELECT user_id, username, sponsor_id
      FROM User
      WHERE role = 'driver'
    `);

    // Map drivers to sponsors
    const sponsorMap = {};
    sponsors.forEach((sponsor) => {
      sponsorMap[sponsor.sponsor_id] = {
        sponsor_id: sponsor.sponsor_id,
        name: sponsor.name,
        contact_email: sponsor.contact_email,
        contact_phone: sponsor.contact_phone,
        drivers: [],
      };
    });

    drivers.forEach((driver) => {
      if (sponsorMap[driver.sponsor_id]) {
        sponsorMap[driver.sponsor_id].drivers.push({
          id: driver.user_id,
          name: driver.username,
        });
      }
    });

    res.status(200).json(Object.values(sponsorMap));
  } catch (error) {
    console.error("Error fetching sponsor hierarchy:", error);
    res.status(500).json({ error: "Internal server error" });
  }
}

