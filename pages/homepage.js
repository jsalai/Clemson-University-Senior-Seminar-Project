import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import '../src/app/globals.css';

export default function Homepage() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchEtsyProducts = async () => {
      try {
        const response = await fetch('/api/etsy'); // Fetch from Next.js API route
        const data = await response.json();
        setProducts(data.results || []); // Ensure products array exists
      } catch (error) {
        console.error('Error fetching Etsy products:', error);
      }
    };

    fetchEtsyProducts();
  }, []);

  return (
    <div className="bg-gray-100 min-h-screen">
      {/* Navigation Bar */}
      <nav className="bg-gray-900 text-white p-4 flex justify-between items-center w-full fixed top-0 left-0">
        {/* Left Side Links */}
        <div className="flex space-x-6">
          <Link href="/cart" className="hover:text-gray-400">Cart</Link>
          <Link href="/shop" className="hover:text-gray-400">Shop</Link>
          <Link href="/orders" className="hover:text-gray-400">Orders</Link>
          <Link href="/redeem" className="hover:text-gray-400">Redeem</Link>
        </div>

        {/* Right Side Account Link */}
        <div>
          <Link href="/account" className="hover:text-gray-400">Account</Link>
        </div>
      </nav>

      {/* Main Page Content */}
      <div className="flex flex-col items-center justify-center min-h-screen pt-16">
        <h1 className="text-2xl text-gray-700 text-center mb-8">
          Welcome to the Homepage! Here are some of our sponsor offered rewards.
        </h1>

        {/* Grid Layout for Products */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 w-full max-w-5xl px-4">
          {products.length > 0 ? (
            products.map((product) => (
              <div key={product.listing_id} className="w-64 h-80 relative bg-gray-300 rounded-lg overflow-hidden">
                {/* Product Image */}
                <div className="w-full h-4/5">
                  <Image
                    src={product.images?.[0]?.url_170x135 || '/images/default.jpg'} // Fallback image
                    alt={product.title}
                    layout="responsive"
                    width={300}
                    height={250}
                    objectFit="cover"
                  />
                </div>

                {/* Price & Link */}
                <div className="w-full h-1/5 bg-blue-500 text-white flex flex-col items-center justify-center text-lg font-semibold">
                  {product.price ? `$${product.price.amount / 100}` : 'N/A'}
                  <Link href={product.url} target="_blank" className="text-sm underline">
                    View on Etsy
                  </Link>
                </div>
              </div>
            ))
          ) : (
            <p className="text-gray-500 text-lg">Loading products...</p>
          )}
        </div>
      </div>
    </div>
  );
}

