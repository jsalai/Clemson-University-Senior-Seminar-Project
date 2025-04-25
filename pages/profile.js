import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import { FaHome, FaHeart, FaShoppingCart, FaSignOutAlt, FaCog, FaQuestion } from "react-icons/fa";
import '../src/app/globals.css';

export default function Profile() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [currentUsername, setCurrentUsername] = useState("");
  const [currentEmail, setCurrentEmail] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");

  const [flashMessage, setFlashMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("userSession");
    sessionStorage.removeItem("userSession");
    router.push("/logout");
  };

  useEffect(() => {
    async function fetchUserData() {
      try {
        const response = await fetch("/api/user");
        if (response.ok) {
          const data = await response.json();
          setCurrentUsername(data.username);
          setCurrentEmail(data.email);
          setCurrentPassword(data.password);
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    }
    fetchUserData();
  }, []);

  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const updates = {};
    if (username && username !== currentUsername) updates.username = username;
    if (email && email !== currentEmail) updates.email = email;
    if (password && password !== currentPassword) updates.password = password;

    if (Object.keys(updates).length === 0) {
      setFlashMessage("No changes detected.");
      return;
    }

    if (updates.email && !isValidEmail(updates.email)) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    try {
      const response = await fetch("/api/update-profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
      });

      if (response.ok) {
        setFlashMessage("Profile updated successfully!");
        setErrorMessage("");

        if (updates.username) {
          setCurrentUsername(updates.username);
          setUsername("");
        }
        if (updates.email) {
          setCurrentEmail(updates.email);
          setEmail("");
        }
        if (updates.password) {
          setPassword("");
        }
      } else {
        const errorData = await response.json();
        setFlashMessage(errorData.message || "Failed to update profile.");
      }
    } catch (error) {
      console.error("Error updating profile:", error);
      setFlashMessage("An error occurred. Please try again.");
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen p-6 pt-24">
      {/* Navigation Bar */}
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

      <div className="flex flex-col items-center justify-center">
        <div className="bg-white p-6 rounded-lg shadow-lg w-96">
          <h2 className="text-xl font-semibold mb-4">Account Information</h2>

          {flashMessage && <p className="mb-4 text-green-500">{flashMessage}</p>}
          {errorMessage && <p className="mb-4 text-red-500">{errorMessage}</p>}

          <form onSubmit={handleSubmit}>
            <label className="block mb-4">
              Reset username:
              <input
                type="text"
                className="w-full p-2 border rounded-lg mt-1"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder={currentUsername || "Loading..."}
              />
            </label>

            <label className="block mb-4">
              Reset email:
              <input
                type="email"
                className="w-full p-2 border rounded-lg mt-1"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={currentEmail || "Loading..."}
              />
            </label>

            <label className="block mb-4">
              Reset password:
              <input
                type="password"
                className="w-full p-2 border rounded-lg mt-1"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter new password"
              />
            </label>

            <button
              type="submit"
              className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 mb-2"
            >
              Save Changes
            </button>

            <button
              type="button"
              onClick={() => window.history.back()}
              className="w-full bg-gray-500 text-white py-2 rounded-lg hover:bg-gray-600"
            >
              Back
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
