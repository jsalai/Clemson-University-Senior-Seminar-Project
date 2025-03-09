import { useState } from "react";
import Link from "next/link";

export default function SponsorDashboard() {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <div className="bg-gray-100 min-h-screen">
      {/* Navigation Bar */}
      <nav className="bg-gray-900 text-white p-4 flex justify-between items-center w-full fixed top-0 left-0">
        {/* Left Side Links */}
        <div className="flex space-x-6">
          <Link href="/sponsorDash" className="hover:text-gray-400 font-bold">
            Sponsor
          </Link>
          <Link href="/shop" className="hover:text-gray-400">Shop</Link>
          <Link href="/orders" className="hover:text-gray-400">Orders</Link>
        </div>

        {/* Right Side: My Profile Dropdown */}
        <div className="relative">
          <button
            className="hover:text-gray-400 focus:outline-none"
            onClick={() => setDropdownOpen(!dropdownOpen)}
          >
            Account ▼
          </button>

          {dropdownOpen && (
            <div className="absolute right-0 mt-2 w-40 bg-white text-gray-900 shadow-lg rounded-lg">
              <Link
                href="/profile"
                className="block px-4 py-2 hover:bg-gray-200"
                onClick={() => setDropdownOpen(false)}
              >
                My Profile
              </Link>
              <Link
                href="/logout"
                className="block px-4 py-2 hover:bg-gray-200"
                onClick={() => setDropdownOpen(false)}
              >
                Logout
              </Link>
            </div>
          )}
        </div>
      </nav>

      {/* Main Page Content */}
      <div className="flex flex-col items-center justify-center min-h-screen pt-16">
        <h1 className="text-2xl text-gray-700 text-center mb-8">
          Welcome to the Sponsor Dashboard
        </h1>
      </div>
    </div>
  );
}

