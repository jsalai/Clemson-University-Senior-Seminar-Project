import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Wishlist() {
  const [wishlist, setWishlist] = useState([]);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const storedWishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setWishlist(storedWishlist);
    setCart(storedCart);
  }, []);

  const addToCart = (item) => {
    const updatedCart = [...cart, item];
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    removeFromWishlist(item.id);
  };

  const removeFromWishlist = (id) => {
    const updatedWishlist = wishlist.filter((item) => item.id !== id);
    setWishlist(updatedWishlist);
    localStorage.setItem("wishlist", JSON.stringify(updatedWishlist));
  };

  return (
    <div className="bg-gray-100 min-h-screen p-8">
      <h1 className="text-3xl font-bold text-center mb-6">My Wishlist</h1>
      {wishlist.length === 0 ? (
        <p className="text-center text-gray-600">Your wishlist is empty.</p>
      ) : (
        <div className="grid grid-cols-3 gap-6 max-w-6xl mx-auto">
          {wishlist.map((item) => (
            <div key={item.id} className="bg-white p-4 rounded-lg shadow-md">
              <Image src={item.image} alt={item.title} width={250} height={150} className="rounded" />
              <h2 className="text-lg font-semibold mt-2">{item.title}</h2>
              <p className="text-gray-700">{`${item.price}`}</p>
              <div className="flex justify-between mt-4">
                <button
                  onClick={() => addToCart(item)}
                  className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                >
                  Add to Cart
                </button>
                <button
                  onClick={() => removeFromWishlist(item.id)}
                  className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
      <div className="text-center mt-6">
        <Link href="/catalog" className="text-blue-500 hover:underline text-lg">
          Back to Catalog
        </Link>
      </div>
    </div>
  );
}

