import { useEffect, useState } from "react";
import Link from "next/link";

export default function SettingsPage() {
  const [theme, setTheme] = useState("light");
  const [colorTheme, setColorTheme] = useState("blue");
  const [notifications, setNotifications] = useState(true);
  const [language, setLanguage] = useState("en");
  const [showTips, setShowTips] = useState(true);
  const [compactMode, setCompactMode] = useState(false);
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [profilePicture, setProfilePicture] = useState(null);

  useEffect(() => {
    setTheme(localStorage.getItem("theme") || "light");
    setColorTheme(localStorage.getItem("colorTheme") || "blue");
    setNotifications(localStorage.getItem("notifications") === "true");
    setLanguage(localStorage.getItem("language") || "en");
    setShowTips(localStorage.getItem("showTips") === "true");
    setCompactMode(localStorage.getItem("compactMode") === "true");
    setDisplayName(localStorage.getItem("displayName") || "");
    setEmail(localStorage.getItem("email") || "");
    setProfilePicture(localStorage.getItem("profilePicture") || null);

    applyTheme(localStorage.getItem("theme") || "light");
  }, []);

  const applyTheme = (newTheme) => {
    if (newTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  const handleSave = () => {
    localStorage.setItem("theme", theme);
    localStorage.setItem("colorTheme", colorTheme);
    localStorage.setItem("notifications", notifications);
    localStorage.setItem("language", language);
    localStorage.setItem("showTips", showTips);
    localStorage.setItem("compactMode", compactMode);
    localStorage.setItem("displayName", displayName);
    localStorage.setItem("email", email);
    if (profilePicture) {
      localStorage.setItem("profilePicture", profilePicture);
    }
    applyTheme(theme);
    alert("Settings saved!");
  };

  const handleReset = () => {
    localStorage.clear();
    setTheme("light");
    setColorTheme("blue");
    setNotifications(true);
    setLanguage("en");
    setShowTips(true);
    setCompactMode(false);
    setDisplayName("");
    setEmail("");
    setProfilePicture(null);
    document.documentElement.classList.remove("dark");
  };

  const confirmDelete = () => {
    if (passwordInput.length < 4) {
      alert("Please enter your password to confirm.");
      return;
    }
    localStorage.clear();
    alert("Your account has been deleted (locally).");
    setShowDeleteModal(false);
    setPasswordInput("");
  };

  const handleProfilePictureChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfilePicture(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  
  const getButtonColor = () => {
    switch (colorTheme) {
      case "red": return "bg-red-600 hover:bg-red-700";
      case "orange": return "bg-orange-500 hover:bg-orange-600";
      case "purple": return "bg-purple-600 hover:bg-purple-700";
      case "green": return "bg-green-600 hover:bg-green-700";
      default: return "bg-blue-600 hover:bg-blue-700";
    }
  };

  const getTextColor = () => {
    switch (colorTheme) {
      case "red": return "text-red-500 hover:text-red-600";
      case "orange": return "text-orange-500 hover:text-orange-600";
      case "purple": return "text-purple-500 hover:text-purple-600";
      case "green": return "text-green-500 hover:text-green-600";
      default: return "text-blue-500 hover:text-blue-600";
    }
  };

  return (
    <div className="pt-24 px-8 min-h-screen bg-gray-100 dark:bg-gray-900 transition">
      <h1 className="text-3xl font-bold text-black dark:text-white mb-6">Settings</h1>

      {/* User Preferences */}
      <div className="bg-white dark:bg-gray-800 dark:text-white shadow-lg rounded-xl p-6 max-w-3xl mb-12">
        <h2 className="text-xl font-semibold mb-4 text-black dark:text-white">User Preferences</h2>

        {/* Theme */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-black dark:text-white mb-1">Theme</label>
          <select
            value={theme}
            onChange={(e) => setTheme(e.target.value)}
            className="w-full border dark:border-gray-700 bg-white dark:bg-gray-700 text-gray-700 dark:text-white rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 appearance-none"
          >
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </div>

        {/* Accent Color */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-black dark:text-white mb-1">Accent Color</label>
          <select
            value={colorTheme}
            onChange={(e) => setColorTheme(e.target.value)}
            className="w-full border dark:border-gray-700 bg-white dark:bg-gray-700 text-gray-700 dark:text-white rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 appearance-none"
          >
            <option value="blue">Blue (Default)</option>
            <option value="red">Red</option>
            <option value="orange">Orange</option>
            <option value="purple">Purple</option>
            <option value="green">Green</option>
          </select>
        </div>

        {/* Toggles */}
        <div className="space-y-4 text-black dark:text-white">
          <label className="flex items-center space-x-3">
            <input type="checkbox" checked={notifications} onChange={(e) => setNotifications(e.target.checked)} className="form-checkbox h-5 w-5 text-blue-600" />
            <span>Email Notifications</span>
          </label>

          <label className="flex items-center space-x-3">
            <input type="checkbox" checked={showTips} onChange={(e) => setShowTips(e.target.checked)} className="form-checkbox h-5 w-5 text-blue-600" />
            <span>Show Tips and Help Tooltips</span>
          </label>

          <label className="flex items-center space-x-3">
            <input type="checkbox" checked={compactMode} onChange={(e) => setCompactMode(e.target.checked)} className="form-checkbox h-5 w-5 text-blue-600" />
            <span>Enable Compact Layout</span>
          </label>
        </div>
      </div>

      {/* Account Settings */}
      <div className="bg-white dark:bg-gray-800 dark:text-white shadow-lg rounded-xl p-6 max-w-3xl">
        <h2 className="text-xl font-semibold mb-4 text-black dark:text-white">Account Settings</h2>

        {/* Profile Picture Upload */}
        <div className="mb-6 flex flex-col items-center">
          {profilePicture ? (
            <img src={profilePicture} alt="Profile" className="w-24 h-24 rounded-full object-cover mb-4" />
          ) : (
            <div className="w-24 h-24 bg-gray-300 dark:bg-gray-700 rounded-full mb-4"></div>
          )}
          <input
            type="file"
            accept="image/*"
            onChange={handleProfilePictureChange}
            className="text-sm text-gray-700 dark:text-gray-300"
          />
        </div>

        {/* Display Name */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-black dark:text-white mb-1">Display Name</label>
          <input
            type="text"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            className="w-full border dark:border-gray-700 rounded-lg px-4 py-2 text-black bg-white dark:bg-gray-700 dark:text-white"
            placeholder="John Doe"
          />
        </div>

        {/* Email */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-black dark:text-white mb-1">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border dark:border-gray-700 rounded-lg px-4 py-2 text-black bg-white dark:bg-gray-700 dark:text-white"
            placeholder="you@example.com"
          />
        </div>

        <div className="flex space-x-4 mt-6">
          <button onClick={handleSave} className={`${getButtonColor()} text-white px-6 py-2 rounded-lg transition`}>Save Settings</button>
          <button onClick={handleReset} className="bg-gray-600 text-white px-6 py-2 rounded-lg hover:bg-gray-700 transition">Reset All</button>
          <button onClick={() => setShowDeleteModal(true)} className="ml-auto bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition">Delete Account</button>
        </div>
      </div>

      {/* Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-xl w-full max-w-md">
            <h2 className="text-lg font-semibold mb-4 text-black dark:text-white">Confirm Account Deletion</h2>
            <p className="text-sm text-black dark:text-gray-300 mb-4">
              Please enter your password to confirm account deletion.
            </p>
            <input
              type="password"
              placeholder="Password"
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
              className="w-full mb-4 border dark:border-gray-700 px-4 py-2 rounded-lg text-black bg-white dark:bg-gray-700 dark:text-white"
            />
            <div className="flex justify-end space-x-3">
              <button onClick={() => setShowDeleteModal(false)} className="px-4 py-2 rounded-lg bg-gray-300 dark:bg-gray-700 hover:bg-gray-400 dark:hover:bg-gray-600">Cancel</button>
              <button onClick={confirmDelete} className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700">Confirm</button>
            </div>
          </div>
        </div>
      )}

      {/* Back to Home Button */}
      <div className="flex justify-center mt-8">
        <Link
          href="/homepage"
          className={`w-64 px-6 py-3 ${getButtonColor()} text-white text-lg font-semibold rounded-lg transition text-center`}
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
