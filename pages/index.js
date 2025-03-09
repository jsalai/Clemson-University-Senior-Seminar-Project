import '../src/app/globals.css'; // Adjust based on your structure
import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-6">
      <h1 className="text-5xl font-bold text-blue-600 mb-6">TruckBucks</h1>
      <h2 className="text-2xl font-semibold mt-8 text-gray-800">Get Started:</h2>

      {/* Login Button */}
      <Link
        href="/login"
        className="w-64 px-6 py-3 bg-blue-500 text-white text-lg font-semibold rounded-lg hover:bg-blue-700 transition mb-4 flex items-center justify-center text-center"
      >
        Login
      </Link>

      {/* Sign Up Button */}
      <Link
        href="/signup"
        className="w-64 px-6 py-3 bg-blue-500 text-white text-lg font-semibold rounded-lg hover:bg-blue-700 transition mb-4 flex items-center justify-center text-center"
      >
        Sign Up
      </Link>

      {/* About Page Button */}
      <Link
        href="/about"
        className="w-64 px-6 py-3 bg-green-500 text-white text-lg font-semibold rounded-lg hover:bg-green-700 transition mb-4 flex items-center justify-center text-center"
      >
        Learn More
      </Link>

      <p className="flex items-end justify-center h-screen pb-2">
        This is the home page for Team 12's Senior Design Project.
      </p>
    </div>
  );
}

