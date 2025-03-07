import { useState } from 'react';
import { useRouter } from 'next/router'; // To navigate back to login page

export default function SponsorSignUp() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    confirmPassword: '',
    email: '',
    role: 'manager', // Default role
  });

  const [message, setMessage] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setMessage({ type: 'error', text: 'Passwords do not match' });
      return;
    }

    const response = await fetch('/api/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: formData.username,
        password: formData.password,
        email: formData.email,
        role: formData.role, // Sponsor ID will be assigned automatically
      }),
    });

    const data = await response.json();

    if (response.ok) {
      setMessage({ type: 'success', text: 'Sign-up successful! Redirecting...' });

      setTimeout(() => {
        router.push('/sponsorLogin'); // Redirect after success
      }, 2000);
    } else {
      setMessage({ type: 'error', text: data.error || 'Sign-up failed' });
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-sm">
        <h1 className="text-3xl font-bold text-blue-600 mb-6">Sponsor Sign Up</h1>

        {/* Flash Message */}
        {message && (
          <div className={`mb-4 p-3 text-center rounded-lg ${message.type === 'success' ? 'bg-green-200 text-green-800' : 'bg-red-200 text-red-800'}`}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Username */}
          <label className="block text-lg font-medium text-gray-700">Username:</label>
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            required
            className="w-full mt-2 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-900"
          />

          {/* Email */}
          <label className="block text-lg font-medium text-gray-700 mt-3">Email:</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full mt-2 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-900"
          />

          {/* Password */}
          <label className="block text-lg font-medium text-gray-700 mt-3">Password:</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            className="w-full mt-2 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-900"
          />

          {/* Confirm Password */}
          <label className="block text-lg font-medium text-gray-700 mt-3">Confirm Password:</label>
          <input
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
            className="w-full mt-2 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-900"
          />

          {/* Role Selection */}
          <label className="block text-lg font-medium text-gray-700 mt-3">Role:</label>
          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            className="w-full mt-2 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-900"
          >
            <option value="manager">Manager</option>
            <option value="operator">Operator</option>
          </select>

          {/* Buttons */}
          <div className="flex justify-between mt-4">
            <button
              type="button"
              className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-700 transition"
              onClick={() => router.push('/sponsorLogin')}
            >
              Back
            </button>
            <button
              type="submit"
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
            >
              Sign Up
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

