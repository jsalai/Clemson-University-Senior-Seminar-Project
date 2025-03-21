import { useState, useEffect } from "react"; 
import { useRouter } from "next/router";
import Link from "next/link";
import Image from "next/image";
import { FaHome, FaHeart, FaShoppingCart, FaSignOutAlt, FaSync } from "react-icons/fa";
    
export default function DriverDashboard() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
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
    { name: "My Sponsors", link: "/sponsors", image: "/images/mySponsors.png" },
    { name: "My Account", link: "/profile", image: "/images/myProfile.png" }, 
  ];
            
  return (
    <div className="bg-gray-100 min-h-screen">
      {/* Navigation Bar */}
      <nav className="bg-gray-900 text-white p-4 flex justify-between items-center w-full fixed top-0 left-0">
        {/* Left Side Icons */}
        <div className="flex space-x-6">
          <Link href="/homepage" className="hover:text-gray-400">
            <FaHome size={24} />
          </Link>
          <Link href="/wishlist" className="hover:text-gray-400">
            <FaHeart size={24} />
          </Link>
          <Link href="/cart" className="hover:text-gray-400">
            <FaShoppingCart size={24} />
          </Link>
        </div>
 
        {/* Right Side Logout Icon */}
        <button onClick={handleLogout} className="hover:text-gray-400">
          <FaSignOutAlt size={24} />
        </button>
      </nav>

      {/* Main Page Content */}
      <div className="flex flex-col items-center justify-center pt-20 px-4">
        <h1 className="text-2xl text-gray-700 text-center mb-8">Welcome to the Driver Dashboard!</h1>

        {/* Points Section */}
        <div className="grid grid-cols-5 gap-4 w-full max-w-6xl mb-6">
          {pointsData.map((item, index) => (
            <div key={index} className="p-4 text-center">
              <p className="text-5xl font-bold text-gray-900">{item.value}</p>
              <p className="text-sm font-medium text-gray-700 mt-2">{item.label}</p>
            </div>
          ))}
        </div>
        <div className="w-full max-w-6xl flex justify-end items-center gap-4 mb-6">
          <button onClick={fetchPoints} className="text-gray-700 hover:text-gray-900 flex items-center">
            <FaSync size={20} className="mr-2" /> Refresh
          </button>
          <Link href="/pointsHistory" className="text-blue-500 hover:underline">See More</Link>
        </div>

        {/* Bottom Navigation Blocks with Set Height */}
        <div className="grid grid-cols-6 gap-4 w-full max-w-7xl mt-8">
          {navigationItems.map((item, index) => (
            <Link key={index} href={item.link} className="h-70 p-10 bg-gray-200 border border-gray-400 text-center rounded-lg shadow hover:bg-gray-300 flex flex-col items-center justify-center">
              <p className="text-lg font-semibold text-gray-700 mb-2">{item.name}</p>
              <Image src={item.image} alt={item.name} width={60} height={60} />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

