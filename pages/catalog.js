import { useState, useEffect } from "react"; 
import { useRouter } from "next/router";
import Link from "next/link";
import Image from "next/image";
import { FaHome, FaHeart, FaShoppingCart, FaSignOutAlt, FaSync, FaCog, FaQuestion } from "react-icons/fa";
import '../src/app/globals.css';

export default function Catalog() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("laptop");
  const [wishlist, setWishlist] = useState([]);
  const [cart, setCart] = useState([]);

  const handleLogout = () => {
    localStorage.removeItem("userSession");
    sessionStorage.removeItem("userSession");
    router.push("/logout");
  };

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
    
      <div className="bg-gray-100 min-h-screen p-6 pt-24">


      {/* Navigation Bar */}
      <nav className="bg-gradient-to-r from-gray-900 to-gray-800 text-white p-4 flex justify-between items-center fixed top-0 left-0 w-full shadow-lg z-50">
        {/* Left Side Icons */}
        <div className="flex space-x-6">
          <Link href="/homepage" className="hover:text-gray-300" title="Home"><FaHome size={22} /></Link>
          <Link href="/wishlist" className="hover:text-gray-300" title="Wishlist"><FaHeart size={22} /></Link>
          <Link href="/cart" className="hover:text-gray-300" title="Cart"><FaShoppingCart size={22} /></Link>
          <Link href="/settings" className="hover:text-gray-300" title="Settings"><FaCog size={22} /></Link>
          <Link href="/contact" className="hover:text-gray-300" title="Contact"><FaQuestion size={22} /></Link>
        </div>

        {/* Logout Button */}
        <button onClick={handleLogout} className="hover:text-gray-300" title="Logout">
          <FaSignOutAlt size={22} />
        </button>
      </nav>
    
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
