import { useState, useEffect } from "react"; 
import { useRouter } from "next/router";
import Link from "next/link";
import Image from "next/image";
import { FaHome, FaHeart, FaShoppingCart, FaSignOutAlt, FaSync, FaCog, FaQuestion } from "react-icons/fa";
import '../src/app/globals.css';

export default function Orders() {

  const handleLogout = () => {
    localStorage.removeItem("userSession");
    sessionStorage.removeItem("userSession");
    router.push("/logout");
  };
  // Placeholder orders data
  const [orders, setOrders] = useState([
    { id: 1, date: "2023-03-12", items: "Coozie, Sticker Pack", total: "$19.99" },
    { id: 2, date: "2023-02-28", items: "T-Shirt, Keychain", total: "$34.99" },
    { id: 3, date: "2023-01-15", items: "Hoodie, Poster", total: "$49.99" }
  ]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">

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




      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-3xl">
        <h2 className="text-xl font-semibold mb-4">Past Orders</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-500">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3">Order ID</th>
                <th scope="col" className="px-6 py-3">Date</th>
                <th scope="col" className="px-6 py-3">Items</th>
                <th scope="col" className="px-6 py-3">Total</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(order => (
                <tr key={order.id} className="bg-white border-b">
                  <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                    {order.id}
                  </th>
                  <td className="px-6 py-4">
                    {order.date}
                  </td>
                  <td className="px-6 py-4">
                    {order.items}
                  </td>
                  <td className="px-6 py-4">
                    {order.total}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4">
          <Link href="/" passHref>
            
            <Link href="/" passHref>
  <button className="your-button-styles">Back to Home</button>
</Link>

           
          </Link>
        </div>
      </div>
    </div>
  );
}
