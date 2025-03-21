import { useState, useEffect } from "react";
import Image from "next/image";
import { FaHeart, FaShoppingCart } from "react-icons/fa";

export default function Catalog() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("laptop");
  const [wishlist, setWishlist] = useState([]);
  const [cart, setCart] = useState([]);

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

    // Load wishlist and cart from localStorage
    setWishlist(JSON.parse(localStorage.getItem("wishlist")) || []);
    setCart(JSON.parse(localStorage.getItem("cart")) || []);
  }, [query]);

  const addToWishlist = (product) => {
    const updatedWishlist = [...wishlist, {
      id: product.itemId,
      title: product.title,
      price: `${product.price.value} ${product.price.currency}`,
      image: product.image?.imageUrl || "/images/placeholder.jpg",
      url: product.itemWebUrl
    }];
    setWishlist(updatedWishlist);
    localStorage.setItem("wishlist", JSON.stringify(updatedWishlist));
  };

  const addToCart = (product) => {
    const updatedCart = [...cart, {
      id: product.itemId,
      title: product.title,
      price: `${product.price.value} ${product.price.currency}`,
      image: product.image?.imageUrl || "/images/placeholder.jpg",
      url: product.itemWebUrl
    }];
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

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
              <div key={product.itemId} className="bg-white p-4 rounded-lg shadow-md relative">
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
                <div className="flex justify-between mt-4">
                  <button
                    onClick={() => addToWishlist(product)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <FaHeart size={20} />
                  </button>
                  <button
                    onClick={() => addToCart(product)}
                    className="text-green-500 hover:text-green-700"
                  >
                    <FaShoppingCart size={20} />
                  </button>
                </div>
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
