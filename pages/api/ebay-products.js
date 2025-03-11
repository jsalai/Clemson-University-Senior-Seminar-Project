export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ message: "Method Not Allowed" });
  }

  const ebayToken = process.env.EBAY_APP_TOKEN;
  if (!ebayToken) {
    return res.status(500).json({ message: "Missing eBay API token" });
  }

  const query = req.query.q || "laptop";
  const limit = req.query.limit || 10;

  try {
    const response = await fetch(
      `https://api.ebay.com/buy/browse/v1/item_summary/search?q=${encodeURIComponent(query)}&limit=${limit}`,
      {
        method: "GET",
        headers: {
          "Authorization": `Bearer ${ebayToken}`,
          "Content-Type": "application/json",
        },
      }
    );

    if (response.status === 401) {
      throw new Error("Unauthorized: Invalid or expired eBay API token.");
    }

    if (!response.ok) {
      throw new Error(`eBay API error: ${response.statusText}`);
    }

    const data = await response.json();
    return res.status(200).json(data.itemSummaries || []);
  } catch (error) {
    console.error("Error fetching eBay products:", error.message);
    return res.status(500).json({ message: error.message });
  }
}

