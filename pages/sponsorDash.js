import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { FaHome, FaSignOutAlt, FaUsers, FaFileAlt, FaSync } from "react-icons/fa";
import { Line } from "react-chartjs-2";
import { Chart as ChartJS, LineElement, CategoryScale, LinearScale, PointElement } from "chart.js";
ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement);

export default function SponsorDashboard() {
  const [stats, setStats] = useState({
    totalPoints: 5000,
    pointsUsed: 2750,
    totalDrivers: 42,
    topDriver: "Driver One",
    goodPractices: 15,
    badPractices: 3,
    topReward: {
      title: "Wireless Earbuds"
    }
  });

  const [activityFeed, setActivityFeed] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = () => {
    setStats({
      totalPoints: 5000,
      pointsUsed: 2750,
      totalDrivers: 42,
      topDriver: "Driver One",
      goodPractices: 15,
      badPractices: 3,
      topReward: {
        title: "Wireless Earbuds"
      }
    });
    setActivityFeed([
      { name: "Driver One", action: "Completed Delivery", points: 20, type: "+", time: "2025-04-01 10:00 AM", id: 1 },
      { name: "Driver Two", action: "Late Delivery", points: 10, type: "-", time: "2025-04-01 09:00 AM", id: 2 },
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
      <nav className="bg-gray-900 text-white p-4 flex justify-between items-center w-full fixed top-0 left-0 z-10">
        <div className="flex space-x-6 items-center">
          <Link href="/sponsor-dashboard" className="hover:text-gray-400">
            <FaHome size={24} />
          </Link>
          <Link href="/sponsorHierarchy" className="hover:text-gray-400">
            <FaUsers size={24} />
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
        <h1 className="text-2xl text-gray-700 text-center mb-8">
          Welcome to the Sponsor Dashboard!
        </h1>

        <div className="grid grid-cols-7 gap-4 w-full max-w-7xl mb-4 text-center">
          <div>
            <p className="text-4xl font-bold text-gray-900">{stats.totalPoints}</p>
            <p className="text-sm text-gray-600">Total Points Distributed</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-gray-900">{stats.pointsUsed}</p>
            <p className="text-sm text-gray-600">Points Used by Drivers</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-gray-900">{stats.totalDrivers}</p>
            <p className="text-sm text-gray-600">Number of Drivers</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-gray-900">{stats.goodPractices}</p>
            <p className="text-sm text-gray-600">Good Driving Practices This Month</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-gray-900">{stats.badPractices}</p>
            <p className="text-sm text-gray-600">Bad Driving Practices This Month</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">{stats.topDriver}</p>
            <p className="text-sm text-gray-600">Top Driver of the Month</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">{stats.topReward.title}</p>
            <p className="text-sm text-gray-600">Top Reward of the Month</p>
          </div>
        </div>

        <div className="w-full max-w-7xl text-right mb-6">
          <button onClick={fetchData} className="text-gray-700 hover:text-gray-900 flex items-center gap-1 justify-end">
            <FaSync size={18} /> Refresh
          </button>
        </div>

        <div className="w-full max-w-6xl">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">Driver Activity Feed</h2>
          <table className="min-w-full bg-white rounded shadow overflow-hidden">
            <thead>
              <tr className="bg-gray-200 text-gray-600 text-left text-sm">
                <th className="px-4 py-2">Driver</th>
                <th className="px-4 py-2">Action</th>
                <th className="px-4 py-2">Points</th>
                <th className="px-4 py-2">+/–</th>
                <th className="px-4 py-2">Time</th>
              </tr>
            </thead>
            <tbody>
              {activityFeed.map((entry, index) => (
                <tr key={index} className="border-t text-sm text-gray-700 hover:bg-gray-50">
                  <td className="px-4 py-2">
                    <Link href={`/driver/${entry.id}`} className="hover:underline">
                      {entry.name}
                    </Link>
                  </td>
                  <td className="px-4 py-2">{entry.action}</td>
                  <td className="px-4 py-2">{entry.points}</td>
                  <td className="px-4 py-2">{entry.type}</td>
                  <td className="px-4 py-2">{entry.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid grid-cols-3 gap-6 mt-10 w-full max-w-6xl">
          <Link href="/add-driver" className="p-6 bg-gray-200 border border-gray-400 text-center rounded-lg shadow hover:bg-gray-300">
            <p className="text-lg font-semibold text-gray-700">Add New Driver</p>
          </Link>
          <Link href="/edit-points" className="p-6 bg-gray-200 border border-gray-400 text-center rounded-lg shadow hover:bg-gray-300">
            <p className="text-lg font-semibold text-gray-700">Edit A Driver's Points</p>
          </Link>
          <Link href="/rules" className="p-6 bg-gray-200 border border-gray-400 text-center rounded-lg shadow hover:bg-gray-300">
            <p className="text-lg font-semibold text-gray-700">Review Sponsorship Rules</p>
          </Link>
        </div>

        <div className="mt-10 w-full max-w-4xl">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">Analytics: Points Trend Over Time</h2>
          <Line data={chartData} />
        </div>
      </div>
    </div>
  );
}
