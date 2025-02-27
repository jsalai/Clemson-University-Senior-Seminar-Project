import '../src/app/globals.css';
import { useState, useEffect } from "react";
import Link from "next/link";

export default function TruckerLogin() {
  
  const [formData, setFormData] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [dbStatus, setDbStatus] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
  }
/*
    try {
      const res = await fetch("http://35.171.27.228:3001/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (data.success) {
        alert("Login successful!");
      } else {
        setError(data.message);
      }
    } catch (error) {
      setError("Failed to connect to server.");
    }
  };

  useEffect(() => {
    const checkDbConnection = async () => {
      try {
        const response = await fetch("/api/check-db");
        const data = await response.json();
        if (data.success) {
          setDbStatus("Connected to RDS Database successfully.");
        } else {
          setDbStatus("Failed to connect to the database.");
        }
      } catch (error) {
        setDbStatus("Error: Unable to check database connection.");
      }
    };

    checkDbConnection();
  }, []);
*/
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-sm">
        <h1 className="text-3xl font-bold text-blue-600 mb-6">Login</h1>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="username" className="block text-lg font-medium text-gray-700">Username</label>
            <input
              type="text"
              id="username"
              name="username"
              value={formData.username}
              onChange={handleChange}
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
              value={formData.password}
              onChange={handleChange}
              className="w-full mt-2 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your password"
            />
          </div>
          {error && <p className="text-red-500">{error}</p>}
          <button
            type="submit"
            className="w-full px-6 py-3 bg-blue-500 text-white text-lg font-semibold rounded-lg hover:bg-blue-700 transition"
          >
            Login
          </button>
          <Link href="/truckerSignup" className="block mt-4 text-center text-blue-600 hover:underline">
            Sign Up
          </Link>
        </form>

        {/* Display the database connection status */}
        <div className="mt-4">
          <p className="text-lg">{dbStatus}</p>
        </div>
      </div>
    </div>
  );
}