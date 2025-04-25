import { useState, useEffect } from "react"; 
import { useRouter } from "next/router";
import Link from "next/link";
import Image from "next/image";
import { FaHome, FaHeart, FaShoppingCart, FaSignOutAlt, FaSync, FaCog, FaQuestion } from "react-icons/fa";
import '../src/app/globals.css';
export default function DriverDashboard() {
  const [pointsData, setPointsData] = useState([
    { label: "Available Points", value: 0 },
    { label: "Points Earned This Month", value: 0 },
    { label: "Points Deducted", value: 0 },
    { label: "Points Spent", value: 0 },
    { label: "Total Points All Time", value: 0 },
  ]);

  const router = useRouter();

  useEffect(() => {
    fetchPoints();
  }, []);

  const fetchPoints = async () => {
    try {
      const response = await fetch(`/api/get-points?user_id=1`);
      const data = await response.json();
      setPointsData([
        { label: "Available Points", value: data.availablePoints },
        { label: "Points Earned This Month", value: data.earnedThisMonth },
        { label: "Points Deducted", value: data.pointsDeducted },
        { label: "Points Spent", value: data.pointsSpent },
        { label: "Total Points All Time", value: data.totalPoints },
      ]);
    } catch (error) {
      console.error("Failed to fetch points:", error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("userSession");
    sessionStorage.removeItem("userSession");
    router.push("/logout");
  };

  const navigationItems = [
    { name: "Redeem Points", link: "/redeem", image: "/images/redeemPoints.png" },
    { name: "Browse Catalog", link: "/catalog", image: "/images/browseCatalog.png" },
    { name: "Driving Goals", link: "/goals", image: "/images/myGoals.png" },
    { name: "My Orders", link: "/orders", image: "/images/myOrders.png" },
    { name: "My Sponsors", link: "/driver/sponsors", image: "/images/mySponsors.png" },
    { name: "My Account", link: "/profile", image: "/images/myProfile.png" },
    { name: "Submit Feedback", link: "/feedback", image: "/images/feedback.png" },

  ];

  return (
    <div className="bg-gray-100 min-h-screen">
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

      {/* Page Content */}
      <div className="pt-24 px-8 max-w-[1440px] mx-auto">
        {/* Header */}
        <h1 className="text-4xl font-bold text-gray-800 text-center mb-12">
          Welcome to the Driver Dashboard!
        </h1>

        {/* Points Section */}
        <div className="bg-white rounded-xl shadow-lg p-10 mb-16">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-semibold text-gray-700">Your Points</h2>
            <div className="flex items-center space-x-6">
              <button onClick={fetchPoints} className="text-blue-600 hover:text-blue-800 flex items-center">
                <FaSync className="mr-2" /> Refresh
              </button>
              <Link href="/pointsHistory" className="text-blue-500 hover:underline">
                See More
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {pointsData.map((item, index) => (
              <div key={index} className="bg-blue-500 text-white p-6 rounded-lg text-center shadow-md hover:shadow-xl transition-all duration-200">
                <p className="text-4xl font-extrabold">{item.value}</p>
                <p className="mt-2 text-sm font-medium">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Icons Row */}
        <div className="w-full overflow-x-auto mb-20">
          <div className="flex space-x-6 min-w-[850px] justify-start px-2">
            {navigationItems.map((item, index) => (
              <Link
                key={index}
                href={item.link}
                className="min-w-[160px] bg-white hover:bg-gray-50 p-6 rounded-xl border border-gray-200 shadow-md flex flex-col items-center text-center transition-all duration-200"
              >
                <Image src={item.image} alt={item.name} width={60} height={60} className="mb-3" />
                <p className="text-md font-medium text-gray-700">{item.name}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
