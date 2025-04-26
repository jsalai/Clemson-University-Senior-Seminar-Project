// pages/sponsor-dashboard.js

import { useState, useEffect } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import {
  FaHome,
  FaSignOutAlt,
  FaUsers,
  FaFileAlt,
  FaSync,
  FaClipboardList,
} from "react-icons/fa";

// Register all chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

// Dynamically import Line chart (no SSR)
const Line = dynamic(
  () => import("react-chartjs-2").then((mod) => mod.Line),
  { ssr: false }
);

export default function SponsorDashboard() {
  const [stats, setStats] = useState({
    totalPoints: 5000,
    pointsUsed: 2750,
    totalDrivers: 42,
    topDriver: "Driver One",
    goodPractices: 15,
    badPractices: 3,
    topReward: { title: "Wireless Earbuds" },
  });

  // Always initialize as empty array to allow .map()
  const [activityFeed, setActivityFeed] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = () => {
    // TODO: replace these with real API calls
    setStats({
      totalPoints: 5000,
      pointsUsed: 2750,
      totalDrivers: 42,
      topDriver: "Driver One",
      goodPractices: 15,
      badPractices: 3,
      topReward: { title: "Wireless Earbuds" },
    });
    setActivityFeed([
      {
        id: 1,
        name: "Driver One",
        action: "Completed Delivery",
        points: 20,
        type: "+",
        time: "2025-04-01 10:00 AM",
      },
      {
        id: 2,
        name: "Driver Two",
        action: "Late Delivery",
        points: 10,
        type: "-",
        time: "2025-04-01 09:00 AM",
      },
    ]);
  };

  const handleLogout = () => {
    localStorage.removeItem("userSession");
    sessionStorage.removeItem("userSession");
    window.location.href = "/logout";
  };

  const chartData = {
    labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
    datasets: [
      {
        label: "Points Added",
        data: [200, 300, 400, 250],
        borderColor: "green",
        fill: false,
      },
      {
        label: "Points Deducted",
        data: [50, 100, 75, 60],
        borderColor: "red",
        fill: false,
      },
    ],
  };

  return (
    <div className="bg-gray-100 min-h-screen">
      <nav className="bg-gray-900 text-white p-4 flex justify-between fixed top-0 w-full z-10">
        <div className="flex space-x-6 items-center">
          <Link href="/sponsor-dashboard" className="hover:text-gray-400">
            <FaHome size={24} />
          </Link>
          <Link href="/reports" className="hover:text-gray-400">
            <FaFileAlt size={24} />
          </Link>
        </div>
        <button onClick={handleLogout} className="hover:text-gray-400">
          <FaSignOutAlt size={24} />
        </button>
      </nav>

      <div className="pt-20 px-4 flex flex-col items-center">
        <h1 className="text-2xl text-gray-700 mb-8">
          Welcome to the Sponsor Dashboard!
        </h1>

        {/* Stats Grid */}
        <div className="grid grid-cols-7 gap-4 w-full max-w-7xl mb-4 text-center">
          {/* ... your 7 stat cards ... */}
        </div>

        {/* Refresh */}
        <div className="w-full max-w-7xl text-right mb-6">
          <button
            onClick={fetchData}
            className="flex items-center gap-1 text-gray-700 hover:text-gray-900"
          >
            <FaSync /> Refresh
          </button>
        </div>

        {/* Activity Feed */}
        <div className="w-full max-w-6xl mb-10">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">
            Driver Activity Feed
          </h2>
          <table className="min-w-full bg-white rounded shadow overflow-hidden">
            {/* ... table header & body ... */}
          </table>
        </div>

        {/* Action Tiles */}
        <div className="grid grid-cols-4 gap-6 w-full max-w-6xl">
          <Link
            href="/add-driver"
            className="p-6 bg-gray-200 border rounded shadow hover:bg-gray-300 text-center"
          >
            <FaUsers className="mx-auto mb-2 text-gray-700" size={32} />
            <p className="font-semibold text-gray-700">Add New Driver</p>
          </Link>

          {/* <-- Updated this one: */}
          <Link
            href="/sponsor/edit-driver-points"
            className="p-6 bg-gray-200 border rounded shadow hover:bg-gray-300 text-center"
          >
            <FaFileAlt className="mx-auto mb-2 text-gray-700" size={32} />
            <p className="font-semibold text-gray-700">
              Edit A Driver’s Points
            </p>
          </Link>

          <Link
            href="/sponsor/applications"
            className="p-6 bg-gray-200 border rounded shadow hover:bg-gray-300 text-center"
          >
            <FaClipboardList
              className="mx-auto mb-2 text-gray-700"
              size={32}
            />
            <p className="font-semibold text-gray-700">View Applications</p>
          </Link>

          <Link
            href="/rules"
            className="p-6 bg-gray-200 border rounded shadow hover:bg-gray-300 text-center"
          >
            <FaFileAlt className="mx-auto mb-2 text-gray-700" size={32} />
            <p className="font-semibold text-gray-700">
              Review Sponsorship Rules
            </p>
          </Link>
        </div>

        {/* Analytics Chart */}
        <div className="mt-10 w-full max-w-4xl">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">
            Analytics: Points Trend Over Time
          </h2>
          <Line data={chartData} />
        </div>
      </div>
    </div>
  );
}

