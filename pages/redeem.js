import { useState } from 'react';
import Link from 'next/link';
import '../src/app/globals.css';

export default function Redeem() {
  const [showForm, setShowForm] = useState(false);
  const [miles, setMiles] = useState('');
  const [minutes, setMinutes] = useState('');
  const [trips, setTrips] = useState('');
  const [points, setPoints] = useState(null);

  // Multiplicative values for point calculation
  const MILES_MULTIPLIER = 2;
  const MINUTES_MULTIPLIER = 1;
  const TRIPS_MULTIPLIER = 5;

  const handleSubmit = (e) => {
    e.preventDefault();

    // Convert input values to integers
    const milesInt = parseInt(miles) || 0;
    const minutesInt = parseInt(minutes) || 0;
    const tripsInt = parseInt(trips) || 0;

    // Calculate redeemed points
    const totalPoints =
      milesInt * MILES_MULTIPLIER +
      minutesInt * MINUTES_MULTIPLIER +
      tripsInt * TRIPS_MULTIPLIER;

    setPoints(totalPoints);
  };

  return (
    <div className="bg-gray-100 min-h-screen">
      {/* Navigation Bar */}
      <nav className="bg-gray-900 text-white p-4 flex justify-between items-center w-full fixed top-0 left-0">
        {/* Left Side Links */}
        <div className="flex space-x-6">
          <Link href="/shop" className="hover:text-gray-400">Shop</Link>
          <Link href="/orders" className="hover:text-gray-400">Orders</Link>
          <Link href="/redeem" className="hover:text-gray-400">Redeem</Link>
          <Link href="/cart" className="hover:text-gray-400">Cart</Link>
        </div>

        {/* Right Side Account Link */}
        <div>
          <Link href="/account" className="hover:text-gray-400">Account</Link>
        </div>
      </nav>

      {/* Main Page Content (Pushed Down to Avoid Overlapping) */}
      <div className="flex flex-col justify-center items-center min-h-screen pt-20">
        <h1 className="text-2xl text-gray-700 mb-6">
          Submit driving reports to redeem points
        </h1>

        {!showForm ? (
          <button
            onClick={() => setShowForm(true)}
            className="px-6 py-3 bg-blue-500 text-white text-lg font-semibold rounded-lg hover:bg-blue-700 transition"
          >
            New Driving Report
          </button>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-white p-6 rounded-lg shadow-lg w-96 mt-4"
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

        {points !== null && (
          <div className="mt-4 text-lg font-semibold text-gray-700">
            Points Redeemed: {points}
          </div>
        )}
      </div>
    </div>
  );
}
