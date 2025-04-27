import { useState } from "react";
import { useRouter } from "next/router";
import { setCookie, destroyCookie } from "nookies";

export default function Login() {
  const [message, setMessage] = useState(null);
  const [messageType, setMessageType] = useState("");
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();

    const username = e.target.username.value;
    const password = e.target.password.value;

    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();

      if (res.ok && data.user) {
        destroyCookie(null, "userId");
        destroyCookie(null, "session");
        destroyCookie(null, "user");

        localStorage.setItem(
          "userSession",
          JSON.stringify({
            user_id: data.user.user_id,
            role: data.user.role,
            sponsor_id: data.user.sponsor_id,
          })
        );

        setCookie(null, "userId", data.user.user_id, {
          path: "/",
          maxAge: 60 * 60 * 24,
        });

        setMessage("Login successful! Redirecting…");
        setMessageType("success");

        setTimeout(() => {
          if (data.user.role === "admin") {
            router.push("/adminDash");
          } else if (data.user.role === "driver") {
            router.push("/homepage");
          } else if (data.user.role === "sponsor_user") {
            router.push("/sponsor-dashboard");
          } else {
            router.push("/homepage");
          }
        }, 1000);
      } else {
        setMessage(data.error || "Invalid credentials.");
        setMessageType("error");
      }
    } catch (error) {
      console.error("Login error:", error);
      setMessage("Server error. Please try again later.");
      setMessageType("error");
    }

    setTimeout(() => setMessage(null), 3000);
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-sm">
        <h1 className="text-3xl font-bold text-blue-600 mb-6">Login</h1>
        {message && (
          <div
            className={`mb-4 p-3 text-center rounded-lg ${
              messageType === "success"
                ? "bg-green-200 text-green-800"
                : "bg-red-200 text-red-800"
            }`}
          >
            {message}
          </div>
        )}
        <form onSubmit={handleLogin}>
          <label className="block text-lg font-medium text-gray-700">
            Username:
          </label>
          <input
            name="username"
            type="text"
            required
            className="w-full mt-2 p-3 border border-gray-300 rounded-lg"
          />
          <label className="block text-lg font-medium text-gray-700 mt-3">
            Password:
          </label>
          <input
            name="password"
            type="password"
            required
            className="w-full mt-2 p-3 border border-gray-300 rounded-lg"
          />
          <button
            type="submit"
            className="w-full mt-4 px-6 py-3 bg-blue-500 text-white text-lg font-semibold rounded-lg hover:bg-blue-700"
          >
            Login
          </button>
        </form>
        <button
          onClick={() => router.push("/signup")}
          className="w-full mt-4 px-6 py-3 bg-green-500 text-white text-lg font-semibold rounded-lg hover:bg-green-700"
        >
          Sign Up
        </button>
        <button
          onClick={() => router.push("/")}
          className="w-full mt-4 px-6 py-3 bg-gray-500 text-white text-lg font-semibold rounded-lg hover:bg-gray-700"
        >
          Back
        </button>
      </div>
    </div>
  );
}

