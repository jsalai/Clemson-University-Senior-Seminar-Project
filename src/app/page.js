import Link from 'next/link'; // Ensure this import is correct

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-5xl font-bold text-blue-600 mb-10">TruckBucks</h1>
      <Link
        href="/truckerlogin"
        className="px-6 py-3 bg-blue-500 text-white text-lg font-semibold rounded-lg hover:bg-blue-700 transition"
      >
        Trucker
      </Link>
      <Link
        href="/sponsorlogin"
        className="px-6 py-3 bg-blue-500 text-white text-lg font-semibold rounded-lg hover:bg-blue-700 transition"
      >
        Sponsor
      </Link>
      
    </div>
  );
}
