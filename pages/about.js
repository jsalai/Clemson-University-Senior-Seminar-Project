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
