// pages/sponsor-hierarchy.js
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/router";

export default function SponsorHierarchy() {
  const router = useRouter();
  const [sponsors, setSponsors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSponsors = async () => {
      try {
        const res = await fetch("/api/sponsor-hierarchy");
        if (!res.ok) {
          throw new Error("Failed to fetch sponsor data");
        }
        const data = await res.json();
        setSponsors(data);
      } catch (err) {
        console.error("Error fetching sponsors:", err);
        setError("Failed to load sponsor data.");
      } finally {
        setLoading(false);
      }
    };

    fetchSponsors();
  }, []);

  const handleBack = () => {
    router.back(); // Go back to the previous page
  };

  return (
    <div className="bg-gray-100 min-h-screen p-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Sponsor Hierarchy</h1>

      <button onClick={handleBack} className="text-blue-600 hover:underline mb-6">
        Back
      </button>

      {loading && <p className="text-gray-600">Loading...</p>}
      {error && <p className="text-red-600">{error}</p>}

      {!loading && !error && (
        <div className="space-y-6">
          {sponsors.map((sponsor) => (
            <div key={sponsor.sponsor_id} className="bg-white shadow-md rounded-lg p-4">
              <h2 className="text-lg font-semibold text-gray-900">{sponsor.name}</h2>
              <ul className="ml-4 mt-2 list-disc text-gray-700">
                {sponsor.drivers.length > 0 ? (
                  sponsor.drivers.map((driver) => (
                    <li key={driver.id}>
                      <Link href={`/driver/${driver.id}`} className="text-blue-600 hover:underline">
                        {driver.name}
                      </Link>
                    </li>
                  ))
                ) : (
                  <li className="italic text-gray-500">No drivers assigned</li>
                )}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

