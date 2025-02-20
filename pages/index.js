import Link from 'next/link'; // Ensure this import is correct

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-5xl font-bold text-blue-600 mb-10">TruckBucks</h1>
      <Link
        href="/truckerLogin"
        className="w-64 px-6 py-3 bg-blue-500 text-white text-lg font-semibold rounded-lg hover:bg-blue-700 transition mb-4 flex items-center justify-center text-center"
      >
        Trucker
      </Link>
      
      <Link
        href="/sponsorLogin"
        className="w-64 px-6 py-3 bg-blue-500 text-white text-lg font-semibold rounded-lg hover:bg-blue-700 transition flex items-center justify-center text-center"
      >
        Sponsor
      </Link>
      
    </div>
  );
}