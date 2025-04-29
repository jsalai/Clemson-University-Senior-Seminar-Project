// pages/profile.js
import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import {
  FaHome,
  FaHeart,
  FaShoppingCart,
  FaSignOutAlt,
  FaCog,
  FaQuestion,
} from "react-icons/fa";

export default function Profile() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [currentUsername, setCurrentUsername] = useState("");
  const [currentEmail, setCurrentEmail] = useState("");
  const [flashMessage, setFlashMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
<<<<<<< HEAD
  const [colorTheme, setColorTheme] = useState('blue');

  const router = useRouter();

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('theme') || 'light';
      const savedColorTheme = localStorage.getItem('colorTheme') || 'blue';
      
      if (savedTheme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      
      setColorTheme(savedColorTheme);
    }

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

  const getButtonColor = () => {
    switch (colorTheme) {
      case 'red': return 'bg-red-600 hover:bg-red-700';
      case 'orange': return 'bg-orange-500 hover:bg-orange-600';
      case 'purple': return 'bg-purple-600 hover:bg-purple-700';
      case 'green': return 'bg-green-600 hover:bg-green-700';
      default: return 'bg-blue-500 hover:bg-blue-600';
    }
  };

  const getHoverColor = () => {
    switch (colorTheme) {
      case 'red': return 'hover:text-red-400';
      case 'orange': return 'hover:text-orange-400';
      case 'purple': return 'hover:text-purple-400';
      case 'green': return 'hover:text-green-400';
      default: return 'hover:text-blue-400';
    }
  };
=======
  const router = useRouter();

  const rawSession =
    typeof window !== "undefined"
      ? sessionStorage.getItem("userSession") ||
        localStorage.getItem("userSession")
      : null;
  const session = rawSession ? JSON.parse(rawSession) : null;
  const userId = session?.user_id;

  useEffect(() => {
    if (!userId) {
      router.replace("/login");
      return;
    }

    const savedTheme = localStorage.getItem("theme") || "light";
    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

    fetch(`/api/user?id=${userId}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load profile");
        return res.json();
      })
      .then((data) => {
        setCurrentUsername(data.username);
        setCurrentEmail(data.email);
      })
      .catch(() => {
        router.replace("/login");
      });
  }, [router, userId]);
>>>>>>> 9886bf8 (Sponsor driver hierarchy and driver management)

  const handleLogout = () => {
    localStorage.removeItem("userSession");
    sessionStorage.removeItem("userSession");
    router.push("/logout");
  };

<<<<<<< HEAD
  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
=======
  const isValidEmail = (addr) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(addr);
>>>>>>> 9886bf8 (Sponsor driver hierarchy and driver management)

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!userId) return;

    const updates = {};
    if (username && username !== currentUsername)
      updates.username = username;
    if (email && email !== currentEmail) updates.email = email;
    if (password) updates.password = password;

    if (Object.keys(updates).length === 0) {
      setFlashMessage("No changes detected.");
      return;
    }
    if (updates.email && !isValidEmail(updates.email)) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    try {
      const res = await fetch("/api/update-profile", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-user-session": rawSession,
        },
        body: JSON.stringify(updates),
      });

      if (res.ok) {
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
        const err = await res.json();
        setErrorMessage(err.error || "Failed to update profile.");
      }
    } catch (err) {
      console.error("Error updating profile:", err);
      setErrorMessage("An error occurred. Please try again.");
    }
  };

  return (
    <div className="bg-gray-100 dark:bg-gray-900 min-h-screen p-6 pt-24 transition">
      <nav className="bg-gradient-to-r from-gray-900 to-gray-800 text-white p-4 flex justify-between items-center fixed top-0 left-0 w-full shadow-lg z-50">
        <div className="flex space-x-6">
<<<<<<< HEAD
          <Link href="/homepage" className={`text-gray-200 dark:text-white ${getHoverColor()} transition`} title="Home">
            <FaHome size={22} />
          </Link>
          <Link href="/wishlist" className={`text-gray-200 dark:text-white ${getHoverColor()} transition`} title="Wishlist">
            <FaHeart size={22} />
          </Link>
          <Link href="/cart" className={`text-gray-200 dark:text-white ${getHoverColor()} transition`} title="Cart">
            <FaShoppingCart size={22} />
          </Link>
          <Link href="/settings" className={`text-gray-200 dark:text-white ${getHoverColor()} transition`} title="Settings">
            <FaCog size={22} />
          </Link>
          <Link href="/contact" className={`text-gray-200 dark:text-white ${getHoverColor()} transition`} title="Contact">
            <FaQuestion size={22} />
          </Link>
        </div>
        <button onClick={handleLogout} className={`text-gray-200 dark:text-white ${getHoverColor()} transition`} title="Logout">
=======
          <Link href="/homepage" title="Home">
            <FaHome
              size={22}
              className="text-gray-200 dark:text-white hover:text-blue-400 dark:hover:text-blue-300 transition"
            />
          </Link>
          <Link href="/wishlist" title="Wishlist">
            <FaHeart
              size={22}
              className="text-gray-200 dark:text-white hover:text-blue-400 dark:hover:text-blue-300 transition"
            />
          </Link>
          <Link href="/cart" title="Cart">
            <FaShoppingCart
              size={22}
              className="text-gray-200 dark:text-white hover:text-blue-400 dark:hover:text-blue-300 transition"
            />
          </Link>
          <Link href="/settings" title="Settings">
            <FaCog
              size={22}
              className="text-gray-200 dark:text-white hover:text-blue-400 dark:hover:text-blue-300 transition"
            />
          </Link>
          <Link href="/contact" title="Contact">
            <FaQuestion
              size={22}
              className="text-gray-200 dark:text-white hover:text-blue-400 dark:hover:text-blue-300 transition"
            />
          </Link>
        </div>
        <button
          onClick={handleLogout}
          title="Logout"
          className="text-gray-200 dark:text-white hover:text-blue-400 dark:hover:text-blue-300 transition"
        >
>>>>>>> 9886bf8 (Sponsor driver hierarchy and driver management)
          <FaSignOutAlt size={22} />
        </button>
      </nav>

      <div className="flex flex-col items-center justify-center mt-12">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg w-96">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">
            Account Information
          </h2>

          {flashMessage && (
            <p className="mb-4 text-green-600 dark:text-green-400">
              {flashMessage}
            </p>
          )}
          {errorMessage && (
            <p className="mb-4 text-red-600 dark:text-red-400">
              {errorMessage}
            </p>
          )}

          <form onSubmit={handleSubmit}>
            <label className="block mb-4 text-gray-700 dark:text-gray-300">
              Reset username:
              <input
                type="text"
                className="w-full p-2 border dark:border-gray-700 dark:bg-gray-700 dark:text-white rounded-lg mt-1"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder={currentUsername || "Loading..."}
              />
            </label>

            <label className="block mb-4 text-gray-700 dark:text-gray-300">
              Reset email:
              <input
                type="email"
                className="w-full p-2 border dark:border-gray-700 dark:bg-gray-700 dark:text-white rounded-lg mt-1"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={currentEmail || "Loading..."}
              />
            </label>

            <label className="block mb-4 text-gray-700 dark:text-gray-300">
              Reset password:
              <input
                type="password"
                className="w-full p-2 border dark:border-gray-700 dark:bg-gray-700 dark:text-white rounded-lg mt-1"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter new password"
              />
            </label>

            <button
              type="submit"
              className={`w-full ${getButtonColor()} text-white py-2 rounded-lg mb-2 transition`}
            >
              Save Changes
            </button>
            <button
              type="button"
              onClick={() => window.history.back()}
              className="w-full bg-gray-500 hover:bg-gray-600 text-white py-2 rounded-lg transition"
            >
              Back
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

