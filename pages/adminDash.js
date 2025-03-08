import Link from "next/link";

export default function AdminDashboard() {
  return (
    <div className="bg-gray-100 min-h-screen">
      {/* Navigation Bar */}
      <nav className="bg-gray-900 text-white p-4 flex justify-between items-center w-full fixed top-0 left-0">
        {/* Left Side Links */}
        <div className="flex space-x-6">
          <Link href="/driverDash" className="hover:text-gray-400">Drivers</Link>
          <Link href="/sponsorDash" className="hover:text-gray-400">Sponsors</Link>
          <Link href="/adminDash" className="hover:text-gray-400 font-bold">Admin</Link>
        </div>

        {/* Right Side Logout Link */}
        <div>
          <Link href="/login" className="hover:text-gray-400">Logout</Link>
        </div>
      </nav>

      {/* Main Page Content */}
      <div className="flex flex-col items-center justify-center min-h-screen pt-16">
        <h1 className="text-2xl text-gray-700 text-center mb-8">
          Welcome to the Admin Dashboard
        </h1>
      </div>
    </div>
  );
}

