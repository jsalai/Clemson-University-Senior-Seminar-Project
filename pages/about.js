import React from "react";
import Link from "next/link";

const About = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-6">
      <div className="bg-white p-8 rounded-lg shadow-md text-center max-w-2xl w-full">
        <h1 className="text-4xl font-bold mb-6 text-gray-800">About TruckBucks</h1>

        <div className="text-lg text-gray-700 space-y-2 mb-8">
          <p><strong>Team#:</strong> 12</p>
          <p><strong>Version:</strong> 12</p>
          <p><strong>Released:</strong> February 26, 2025</p>
          <p><strong>Product:</strong> TruckBucks</p>
          <p><strong>Program:</strong> Good Driver Incentive Program</p>
        </div>

        <div className="prose prose-sm text-gray-600 text-center mb-10">
          <p>TruckBucks rewards safe and reliable truck drivers through a simple points system. Drivers earn points for good behavior, safe driving, and meeting company goals.</p>
          <p>Points can be redeemed for bonuses, gift cards, and recognition. Sponsors can track driver performance, manage rewards, and engage with drivers easily through the platform.</p>
          <p>TruckBucks is secure, easy to use, and designed to support the trucking community.</p>
        </div>

        <div className="flex justify-center">
          <Link
            href="/login"
            className="px-6 py-3 bg-blue-500 text-white text-lg font-semibold rounded-md hover:bg-blue-600 transition"
          >
            Back to Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default About;

