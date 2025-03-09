export default function handler(req, res) {
  if (req.method === "GET") {
    res.status(200).json({ email: "user@example.com" }); // Replace with real user data
  } else {
    res.status(405).end(); // Method Not Allowed
  }
}

