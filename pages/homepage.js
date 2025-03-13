import '../src/app/globals.css';
import { useState } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import Image from "next/image";

export default function DriverDashboard() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const router = useRouter();

  const handleLogout = () => {
    // Clear session storage
    localStorage.removeItem("userSession");
    sessionStorage.removeItem("userSession");

    // Redirect to logout page for 2-second delay
    router.push("/logout");
  };

  return (
    <div className="bg-gray-100 min-h-screen">
      {/* Navigation Bar */}
      <nav className="bg-gray-900 text-white p-4 flex justify-between items-center w-full fixed top-0 left-0">
        {/* Left Side Links */}
        <div className="flex space-x-6">
          <Link href="/catalog" className="hover:text-gray-400">Shop</Link>
          <Link href="/orders" className="hover:text-gray-400">Orders</Link>
          <Link href="/redeem" className="hover:text-gray-400">Redeem</Link>
          <Link href="/cart" className="hover:text-gray-400">Cart</Link>
        </div>

        {/* Right Side Account Dropdown */}
        <div className="relative">
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="hover:text-gray-400 focus:outline-none"
          >
            Account ▼
          </button>

          {dropdownOpen && (
            <div className="absolute right-0 mt-2 w-40 bg-white text-gray-800 rounded-lg shadow-lg z-10">
              <Link href="/profile" className="block px-4 py-2 hover:bg-gray-200">
                My Profile
              </Link>
              <button
                onClick={handleLogout}
                className="block w-full text-left px-4 py-2 hover:bg-gray-200"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Main Page Content */}
      <div className="flex flex-col items-center justify-center min-h-screen pt-16">
        <h1 className="text-2xl text-gray-700 text-center mb-8">
          Welcome to the Driver Dashboard!
        </h1>

        {/* Grid Layout for Products */}
        <div className="grid grid-cols-2 gap-8 w-full max-w-5xl px-4">
          {[1, 2, 3, 4].map((_, index) => (
            <div key={index} className="w-64 h-80 relative bg-gray-300 rounded-lg overflow-hidden">
              <div className="w-full h-4/5">
                <Image
                  src="/images/coozie.jpg"
                  alt="Box Image"
                  width={300}
                  height={250}
                  objectFit="cover"
                />
              </div>
              <div className="w-full h-1/5 bg-blue-500 text-white flex items-center justify-center text-lg font-semibold">
                500 Points
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

