import { useState, useEffect } from "react"; 
import { useRouter } from "next/router";
import Link from "next/link";
import Image from "next/image";
import { FaHome, FaHeart, FaShoppingCart, FaSignOutAlt, FaSync, FaCog, FaQuestion } from "react-icons/fa";
import '../src/app/globals.css';

export default function Sponsors() {

  const handleLogout = () => {
    localStorage.removeItem("userSession");
    sessionStorage.removeItem("userSession");
    router.push("/logout");
  };

  const sponsors = [
    {
      name: "Safe Roads Foundation",
      image: "/images/driveSafe.webp",
      blurb: "Safe Roads Foundation is dedicated to promoting road safety and responsible driving. By partnering with the Good Driver Incentive Program, we encourage drivers to practice safe habits and reduce traffic incidents in our communities.",
      contact: {
        email: "contact@saferoads.org",
        phone: "(555) 987-6543",
        address: "456 Safety Lane, Roadsville, CA 90211"
      }
    },
    {
      name: "Green Drive Initiative",
      image: "/images/greenRoads.jpg",
      blurb: "The Green Drive Initiative believes that responsible driving benefits not just individuals but the environment. We support safe and efficient driving to lower emissions and build a better future for everyone.",
      contact: {
        email: "info@greendrive.org",
        phone: "(555) 765-4321",
        address: "789 Eco Road, Green City, CA 90212"
      }
    }
  ];

  return (
    <div className="bg-gray-100 min-h-screen p-8 pt-24">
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
      <h1 className="text-3xl text-gray-800 font-bold text-center mb-6">My Sponsors</h1>

      <div className="max-w-4xl mx-auto space-y-8">
        {sponsors.map((sponsor, index) => (
          <div key={index} className="bg-white shadow-md rounded-lg p-6 text-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">{sponsor.name}</h2>
            <div className="flex justify-center mb-4">
              <Image src={sponsor.image} alt={sponsor.name} width={150} height={150} />
            </div>
            <p className="text-gray-700 mb-4">{sponsor.blurb}</p>
            <div className="bg-gray-100 p-4 rounded-lg mt-4">
              <h3 className="text-xl font-semibold text-gray-800">Contact Us</h3>
              <p className="text-gray-700">Email: {sponsor.contact.email}</p>
              <p className="text-gray-700">Phone: {sponsor.contact.phone}</p>
              <p className="text-gray-700">Address: {sponsor.contact.address}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-6">
        <Link href="/homepage" className="text-blue-500 hover:underline text-lg">Back to Dashboard</Link>
      </div>
    </div>
  );
}

