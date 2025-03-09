import { useState, useEffect } from "react";

export default function Profile() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [currentEmail, setCurrentEmail] = useState("");
  const [currentPassword, setCurrentPassword] = useState(""); // Assume password is hashed in real apps
  const [flashMessage, setFlashMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    // Fetch user details from the backend API
    async function fetchUserData() {
      try {
        const response = await fetch("/api/user"); // Replace with actual API route
        if (response.ok) {
          const data = await response.json();
          setCurrentEmail(data.email);
          setCurrentPassword(data.password); // Don't store plaintext passwords in production
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    }
    fetchUserData();
  }, []);

  // Function to validate email format
  const isValidEmail = (email) => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Check if email or password hasn't changed
    if ((email === currentEmail || email === "") && (password === currentPassword || password === "")) {
      setFlashMessage("No changes detected. Email and password match current values.");
      return;
    }

    // Validate new email if provided
    if (email && email !== currentEmail && !isValidEmail(email)) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    try {
      const response = await fetch("/api/update-profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email && email !== currentEmail ? email : undefined, // Send only if changed
          password: password && password !== currentPassword ? password : undefined, // Send only if changed
        }),
      });

      if (response.ok) {
        setFlashMessage("Profile updated successfully!");
        setErrorMessage("");

        // Update current email only if it was changed
        if (email && email !== currentEmail) {
          setCurrentEmail(email);
          setEmail(""); // Clear input field after submission
        }

        setPassword(""); // Clear password field
      } else {
        setFlashMessage("Failed to update profile.");
      }
    } catch (error) {
      console.error("Error updating profile:", error);
      setFlashMessage("An error occurred. Please try again.");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-6 rounded-lg shadow-lg w-96">
        <h2 className="text-xl font-semibold mb-4">Account Information</h2>

        {flashMessage && <p className="mb-4 text-green-500">{flashMessage}</p>}
        {errorMessage && <p className="mb-4 text-red-500">{errorMessage}</p>}

        <form onSubmit={handleSubmit}>
          <label className="block mb-2">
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
  );
}

