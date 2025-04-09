import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { FaHome, FaHeart, FaShoppingCart, FaSignOutAlt, FaCog, FaQuestion } from 'react-icons/fa';
import '../src/app/globals.css';

export default function Redeem() {
  const [showForm, setShowForm] = useState(false);
  const [miles, setMiles] = useState('');
  const [minutes, setMinutes] = useState('');
  const [trips, setTrips] = useState('');
  const [points, setPoints] = useState(null);
  const [submissionCount, setSubmissionCount] = useState(0);

  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("userSession");
    sessionStorage.removeItem("userSession");
    router.push("/logout");
  };

  const MILES_MULTIPLIER = 2;
  const MINUTES_MULTIPLIER = 1;
  const TRIPS_MULTIPLIER = 5;

  const handleSubmit = async (e) => {
    e.preventDefault();

    const milesInt = parseInt(miles) || 0;
    const minutesInt = parseInt(minutes) || 0;
    const tripsInt = parseInt(trips) || 0;

    const totalPoints =
      milesInt * MILES_MULTIPLIER +
      minutesInt * MINUTES_MULTIPLIER +
      tripsInt * TRIPS_MULTIPLIER;

    const driverId = 1; // Temporary; replace with actual session user ID later

    try {
      const res = await fetch('/api/redeem', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ driverId, points: totalPoints }),
      });

      if (!res.ok) throw new Error('Failed to update driver points');

      setPoints(totalPoints);
      setSubmissionCount((prev) => prev + 1);
      setMiles('');
      setMinutes('');
      setTrips('');
      setShowForm(false);
    } catch (err) {
      console.error(err);
      alert('Error submitting driving report');
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen">
      {/* Gradient Navigation Bar */}
      <nav className="bg-gradient-to-r from-gray-900 to-gray-800 text-white p-4 flex justify-between items-center fixed top-0 left-0 w-full shadow-lg z-50">
        <div className="flex space-x-6">
          <Link href="/homepage" className="hover:text-gray-300" title="Home"><FaHome size={22} /></Link>
          <Link href="/wishlist" className="hover:text-gray-300" title="Wishlist"><FaHeart size={22} /></Link>
          <Link href="/cart" className="hover:text-gray-300" title="Cart"><FaShoppingCart size={22} /></Link>
          <Link href="/settings" className="hover:text-gray-300" title="Settings"><FaCog size={22} /></Link>
          <Link href="/contact" className="hover:text-gray-300" title="Contact"><FaQuestion size={22} /></Link>
        </div>
        <button onClick={handleLogout} className="hover:text-gray-300" title="Logout">
          <FaSignOutAlt size={22} />
        </button>
      </nav>

      {/* Page Content */}
      <div className="flex flex-col justify-center items-center min-h-screen pt-24 px-4">
        <h1 className="text-2xl text-gray-700 mb-6 text-center">
          Submit a Driving Report to Redeem Points
        </h1>

        {!showForm ? (
          <button
            onClick={() => setShowForm(true)}
            className="px-6 py-3 bg-blue-500 text-white text-lg font-semibold rounded-lg hover:bg-blue-700 transition"
          >
            {submissionCount === 0 ? 'New Driving Report' : 'Submit Another Report'}
          </button>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md mt-4"
          >
            <h2 className="text-xl font-semibold mb-4">Enter Driving Data</h2>

            <label className="block mb-2">
              Miles:
              <input
                type="number"
                value={miles}
                onChange={(e) => setMiles(e.target.value)}
                className="w-full p-2 border rounded mt-1"
                required
              />
            </label>

            <label className="block mb-2">
              Minutes:
              <input
                type="number"
                value={minutes}
                onChange={(e) => setMinutes(e.target.value)}
                className="w-full p-2 border rounded mt-1"
                required
              />
            </label>

            <label className="block mb-4">
              Trips:
              <input
                type="number"
                value={trips}
                onChange={(e) => setTrips(e.target.value)}
                className="w-full p-2 border rounded mt-1"
                required
              />
            </label>

            <button
              type="submit"
              className="w-full px-4 py-2 bg-green-500 text-white font-semibold rounded-lg hover:bg-green-700 transition"
            >
              Submit Report
            </button>
          </form>
        )}

        {points !== null && !showForm && (
          <div className="mt-6 text-center">
            <div className="text-lg font-semibold text-green-700">
              Points Redeemed: {points}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
