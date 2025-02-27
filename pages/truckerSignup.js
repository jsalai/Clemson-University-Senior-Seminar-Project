import '../src/app/globals.css';
export default function TruckerSignUp() {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-100">
        <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-sm">
          <h1 className="text-3xl font-bold text-blue-600 mb-6">Sign Up</h1>
          <form>
            {/* Username Input */}
            <div className="mb-4">
              <label htmlFor="username" className="block text-lg font-medium text-gray-700">Username</label>
              <input
                type="text"
                id="username"
                name="username"
                className="w-full mt-2 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your username"
              />
            </div>
            
            {/* Sponsor Code Input */}
            <div className="mb-4">
              <label htmlFor="sponsorCode" className="block text-lg font-medium text-gray-700">Sponsor Code</label>
              <input
                type="text"
                id="sponsorCode"
                name="sponsorCode"
                className="w-full mt-2 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="Enter sponsor code"
              />
            </div>
            
            {/* Password Input */}
            <div className="mb-4">
              <label htmlFor="password" className="block text-lg font-medium text-gray-700">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                className="w-full mt-2 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your password"
              />
            </div>
            
            {/* Confirm Password Input */}
            <div className="mb-6">
              <label htmlFor="confirmPassword" className="block text-lg font-medium text-gray-700">Confirm Password</label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                className="w-full mt-2 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="Confirm your password"
              />
            </div>
  
            {/* Sign Up Button */}
            <button
              type="submit"
              className="w-full px-6 py-3 bg-blue-500 text-white text-lg font-semibold rounded-lg hover:bg-blue-700 transition"
            >
              Sign Up
            </button>
          </form>
        </div>
      </div>
    );
  }