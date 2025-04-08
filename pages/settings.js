import { useEffect, useState } from "react";

export default function SettingsPage() {
  const [theme, setTheme] = useState("light");
  const [notifications, setNotifications] = useState(true);
  const [language, setLanguage] = useState("en");
  const [showTips, setShowTips] = useState(true);
  const [compactMode, setCompactMode] = useState(false);
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");

  useEffect(() => {
    setTheme(localStorage.getItem("theme") || "light");
    setNotifications(localStorage.getItem("notifications") === "true");
    setLanguage(localStorage.getItem("language") || "en");
    setShowTips(localStorage.getItem("showTips") === "true");
    setCompactMode(localStorage.getItem("compactMode") === "true");
    setDisplayName(localStorage.getItem("displayName") || "");
    setEmail(localStorage.getItem("email") || "");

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
    localStorage.setItem("notifications", notifications);
    localStorage.setItem("language", language);
    localStorage.setItem("showTips", showTips);
    localStorage.setItem("compactMode", compactMode);
    localStorage.setItem("displayName", displayName);
    localStorage.setItem("email", email);
    applyTheme(theme);
    alert("Settings saved!");
  };

  const handleReset = () => {
    localStorage.clear();
    setTheme("light");
    setNotifications(true);
    setLanguage("en");
    setShowTips(true);
    setCompactMode(false);
    setDisplayName("");
    setEmail("");
    document.documentElement.classList.remove("dark");
  };

  const confirmDelete = () => {
    // You can validate passwordInput here if needed
    if (passwordInput.length < 4) {
      alert("Please enter your password to confirm.");
      return;
    }

    // Simulate deletion
    localStorage.clear();
    alert("Your account has been deleted (locally).");
    setShowDeleteModal(false);
    setPasswordInput("");
  };

  return (
    <div className="pt-24 px-8 min-h-screen bg-gray-100 dark:bg-gray-900 transition">
      <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">Settings</h1>

      {/* User Preferences */}
      <div className="bg-white dark:bg-gray-800 dark:text-white shadow-lg rounded-xl p-6 max-w-3xl mb-12">
        <h2 className="text-xl font-semibold mb-4">User Preferences</h2>

        {/* Theme */}
        <div className="mb-6">
          <label className="block text-sm font-medium mb-1">Theme</label>
          <select
            value={theme}
            onChange={(e) => setTheme(e.target.value)}
            className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2 bg-white dark:bg-gray-700 dark:text-white"
          >
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </div>

        {/* Language */}
        <div className="mb-6">
          <label className="block text-sm font-medium mb-1">Language</label>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2 bg-white dark:bg-gray-700 dark:text-white"
          >
            <option value="en">English</option>
            <option value="es">Español</option>
          </select>
        </div>

        {/* Toggles */}
        <div className="space-y-4">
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
        <h2 className="text-xl font-semibold mb-4">Account Settings</h2>

        <div className="mb-6">
          <label className="block text-sm font-medium mb-1">Display Name</label>
          <input
            type="text"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2 bg-white dark:bg-gray-700 dark:text-white"
            placeholder="John Doe"
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2 bg-white dark:bg-gray-700 dark:text-white"
            placeholder="you@example.com"
          />
        </div>

        <div className="flex space-x-4 mt-6">
          <button onClick={handleSave} className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">Save Settings</button>
          <button onClick={handleReset} className="bg-gray-600 text-white px-6 py-2 rounded-lg hover:bg-gray-700 transition">Reset All</button>
          <button onClick={() => setShowDeleteModal(true)} className="ml-auto text-red-600 border border-red-500 px-6 py-2 rounded-lg hover:bg-red-600 hover:text-white transition">Delete Account</button>
        </div>
      </div>

      {/* Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-xl w-full max-w-md">
            <h2 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">Confirm Account Deletion</h2>
            <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
              Please enter your password to confirm account deletion.
            </p>
            <input
              type="password"
              placeholder="Password"
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
              className="w-full mb-4 border border-gray-300 dark:border-gray-600 px-4 py-2 rounded-lg bg-white dark:bg-gray-700 dark:text-white"
            />
            <div className="flex justify-end space-x-3">
              <button onClick={() => setShowDeleteModal(false)} className="px-4 py-2 rounded-lg bg-gray-300 dark:bg-gray-700 hover:bg-gray-400 dark:hover:bg-gray-600">Cancel</button>
              <button onClick={confirmDelete} className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700">Confirm</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
