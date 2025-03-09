export default async function handler(req, res) {
  const apiKey = process.env.ETSY_API_KEY;
  const shopId = process.env.ETSY_SHOP_ID;

  const response = await fetch(
    `https://openapi.etsy.com/v3/application/shops/${shopId}/listings/active`,
    {
      headers: {
        "x-api-key": apiKey,
      },
    }
  );

  const data = await response.json();
  res.status(200).json(data);
}

