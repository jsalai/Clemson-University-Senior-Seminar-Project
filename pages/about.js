<<<<<<< HEAD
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

=======
import Link from 'next/link';

export default function About() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-6">
      <h1 className="text-5xl font-bold text-blue-600 mb-6">About TruckBucks</h1>
      
      <p className="text-lg text-gray-700 text-center max-w-2xl mb-4">
        Truckbucks is a platform designed to connect truckers and sponsors 
        efficiently.
      </p>

      <p className="text-lg text-gray-700 text-center max-w-2xl mb-4">
         With Truckbucks, truckers can find reliable sponsorship opportunities, while 
        sponsors can efficiently allocate funds to support the trucking community. The 
        platform provides seamless authentication, secure transactions, and user-friendly 
        navigation to enhance the experience for all users.
      </p>


      <Link
        href="/"
        className="w-64 px-6 py-3 bg-blue-500 text-white text-lg font-semibold rounded-lg hover:bg-blue-700 transition flex items-center justify-center text-center"
      >
        Back to Home
      </Link>
    </div>
  );
}
>>>>>>> c4e19ea9e0650664b786323c52ab89197dc001eb
