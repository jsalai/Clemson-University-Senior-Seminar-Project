import { useState } from 'react';
import Link from 'next/link';

export default function SponsorLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState(null);
  const [messageType, setMessageType] = useState("success");

  const handleLogin = async (event) => {
    event.preventDefault(); // Prevent form reload

    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage("Login successful! Redirecting...");
        setMessageType("success");

        // Redirect to the sponsor dashboard or about page
        setTimeout(() => {
          window.location.href = "/about";
        }, 2000);
      } else {
        setMessage(data.error || "Invalid credentials. Please try again.");
        setMessageType("error");

        // Remove the error message after 3 seconds
        setTimeout(() => setMessage(null), 3000);
      }
    } catch (error) {
      console.error("Login error:", error);
      setMessage("An error occurred. Please try again.");
      setMessageType("error");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-sm">
        <h1 className="text-3xl font-bold text-blue-600 mb-6">Login</h1>

        {/* Flash Message */}
        {message && (
          <div className={`mb-4 p-3 text-center rounded-lg ${
            messageType === "success" ? "bg-green-200 text-green-800" : "bg-red-200 text-red-800"
          }`}>
            {message}
          </div>
        )}

        <form onSubmit={handleLogin}>
          <div className="mb-4">
            <label htmlFor="username" className="block text-lg font-medium text-gray-700">Username</label>
            <input
              type="text"
              id="username"
              name="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full mt-2 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your username"
            />
          </div>

          <div className="mb-6">
            <label htmlFor="password" className="block text-lg font-medium text-gray-700">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full mt-2 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your password"
            />
          </div>

          <button
            type="submit"
            className="w-full px-6 py-3 bg-blue-500 text-white text-lg font-semibold rounded-lg hover:bg-blue-700 transition mb-4"
          >
            Login
          </button>

          <Link
            href="/sponsorSignup"
            className="w-full px-6 py-3 bg-gray-500 text-white text-lg font-semibold rounded-lg hover:bg-gray-700 transition mb-4 inline-block flex items-center justify-center text-center"
          >
            Sign Up
          </Link>
        </form>
      </div>
    </div>
  );
}

