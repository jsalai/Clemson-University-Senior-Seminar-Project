import { useState, useEffect } from "react";
import Image from "next/image";

export default function Catalog() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("laptop");

  useEffect(() => {
    async function fetchProducts() {
      setLoading(true);
      try {
        const response = await fetch(`/api/ebay-products?q=${query}`);
        const data = await response.json();
        setProducts(data);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, [query]);

  return (
    <div className="bg-gray-100 min-h-screen p-6">
      <h1 className="text-3xl font-semibold text-gray-700 text-center mb-6">
        eBay Product Catalog
      </h1>

      {/* Search Bar */}
      <div className="flex justify-center mb-6">
        <input
          type="text"
          className="p-2 border rounded-l-lg w-1/2"
          placeholder="Search for products..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button
          className="bg-blue-500 text-white px-4 rounded-r-lg"
          onClick={() => setQuery(query)}
        >
          Search
        </button>
      </div>

      {loading ? (
        <p className="text-center">Loading products...</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.length > 0 ? (
            products.map((product) => (
              <div key={product.itemId} className="bg-white p-4 rounded-lg shadow-md">
                <Image
                  src={product.image?.imageUrl || "/images/placeholder.jpg"}
                  alt={product.title}
                  width={200}
                  height={150}
                  className="rounded-lg"
                />
                <h3 className="text-sm font-semibold mt-2 text-gray-800">
                  {product.title}
                </h3>
                <p className="text-gray-600">
                  ${product.price.value} {product.price.currency}
                </p>
                <a
                  href={product.itemWebUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block mt-2 text-blue-500 hover:underline"
                >
                  View on eBay
                </a>
              </div>
            ))
          ) : (
            <p className="text-center">No products found.</p>
          )}
        </div>
      )}
    </div>
  );
}

