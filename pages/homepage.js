import Link from 'next/link';
import Image from 'next/image';
import '../src/app/globals.css';

export default function Homepage() {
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
        <div className="grid grid-cols-2 gap-8 w-full max-w-5xl px-4">
          {/* Product Box */}
          {[1, 2, 3, 4].map((_, index) => (
            <div key={index} className="w-64 h-80 relative bg-gray-300 rounded-lg overflow-hidden">
              {/* Image section (top 80%) */}
              <div className="w-full h-4/5">
                <Image
                  src="/images/coozie.jpg" // Correct path to the image
                  alt="Box Image"
                  layout="responsive"
                  width={300}
                  height={250}
                  objectFit="cover" // Ensures the image fits to the box's size
                />
              </div>

              {/* Blue background section (bottom 20%) */}
              <div className="w-full h-1/5 bg-blue-500 text-white flex items-center justify-center text-lg font-semibold">
                300 Points
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
