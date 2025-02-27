import React from "react";

const About = () => {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-b from-blue-400 to-blue-600">
      <div className="bg-white p-8 rounded-lg shadow-lg text-center max-w-lg">
        <h1 className="text-4xl font-bold mb-4 text-gray-900">About TruckBucks</h1>
        <div className="text-lg text-gray-800 space-y-2">
          <p><strong>Team#:</strong> 12</p>
          <p><strong>Version:</strong> 1</p>
          <p><strong>Released:</strong> February 26, 2025</p>
          <p><strong>Product:</strong> TruckBucks</p>
          <p><strong>About:</strong> Good Driver Incentive Program</p>
        </div>
      </div>
    </div>
  );
};

export default About;

