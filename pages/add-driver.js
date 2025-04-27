// pages/add-driver.js

import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { parseCookies } from "nookies";

export default function AddDriver() {
  const router = useRouter();
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [sponsorId, setSponsorId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const cookies = parseCookies();
    console.log("All cookies:", cookies);

    if (cookies.userId) {
      fetch(`/api/user?id=${cookies.userId}`, { credentials: "include" })
        .then((res) => {
          if (!res.ok) throw new Error(`Status ${res.status}`);
          return res.json();
        })
        .then((userData) => {
          console.log("User data from server:", userData);
          if (userData.role === "sponsor_user" && userData.sponsor_id) {
            setSponsorId(userData.sponsor_id);
          } else {
            setError("You are not authorized to add drivers.");
          }
        })
        .catch((err) => {
          console.error("Failed to fetch user info:", err);
          setError("Error loading user info.");
        })
        .finally(() => setLoading(false));
    } else {
      console.error("No userId cookie found.");
      setError("Not logged in.");
      setLoading(false);
    }
  }, []);

  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!form.username || !form.email || !form.password) {
      setError("All fields are required.");
      return;
    }
    if (!sponsorId) {
      setError("Sponsor ID missing. Cannot submit.");
      return;
    }

    try {
      const res = await fetch("/api/drivers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: form.username,
          email: form.email,
          password: form.password,
          sponsorId: sponsorId,
        }),
        credentials: "include",
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Failed to add driver.");
      }

      setSuccess("Driver created successfully!");
      setForm({ username: "", email: "", password: "" });

      // Redirect after a short delay
      setTimeout(() => router.push("/sponsor-dashboard"), 2000);
    } catch (err) {
      console.error(err);
      setError(err.message || "An error occurred.");
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <p className="text-gray-600">Loading...</p>
      </div>
    );
  }

  if (error && !sponsorId) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <div className="bg-white p-8 rounded-xl shadow-md text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-4">{error}</h1>
          <button
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
            onClick={() => router.push("/login")}
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-6">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">
        <h1 className="text-2xl font-bold mb-6 text-center text-gray-800">Add New Driver</h1>

        {error && <p className="text-red-600 mb-4 text-center">{error}</p>}
        {success && <p className="text-green-600 mb-4 text-center">{success}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="username"
            value={form.username}
            onChange={handleChange}
            placeholder="Username"
            className="w-full border rounded px-3 py-2"
            required
          />
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
            className="w-full border rounded px-3 py-2"
            required
          />
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Password"
            className="w-full border rounded px-3 py-2"
            required
          />
          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-semibold py-2 px-4 rounded hover:bg-blue-700 transition"
          >
            Create Driver
          </button>
        </form>
      </div>
    </div>
  );
}

