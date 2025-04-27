// pages/pointsHistory.js
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function PointsHistory() {
  const [pointsChanges, setPointsChanges] = useState([]);
  const [loading, setLoading]       = useState(true);
  const [userId, setUserId]         = useState(null);

  useEffect(() => {
    // 1) grab the session you stored at login
    const session = JSON.parse(localStorage.getItem('userSession') || 'null');
    if (!session?.user_id) {
      setLoading(false);
      return;
    }
    setUserId(session.user_id);

    // 2) fetch their history
    fetch(`/api/points-change?userId=${session.user_id}`)
      .then((res) => res.json())
      .then((data) => setPointsChanges(data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-500">Loading your points history…</p>
      </div>
    );
  }

  return (
    <div className="bg-gray-100 min-h-screen p-8">
      <h1 className="text-3xl text-gray-800 font-bold text-center mb-6">
        Points History{userId && ` for Driver #${userId}`}
      </h1>

      <div className="max-w-5xl mx-auto bg-white shadow-md rounded-lg p-6">
        <table className="w-full border-collapse border border-gray-200">
          <thead>
            <tr className="bg-gray-300">
              <th className="p-3 text-left text-gray-700">Date</th>
              <th className="p-3 text-left text-gray-700">Time</th>
              <th className="p-3 text-left text-gray-700">Reason</th>
              <th className="p-3 text-center text-gray-700">Change</th>
              <th className="p-3 text-right text-gray-700">After</th>
            </tr>
          </thead>
          <tbody>
            {pointsChanges.length > 0 ? (
              pointsChanges.map((e) => (
                <tr key={e.id} className="border-t border-gray-200">
                  <td className="p-3 text-gray-600">{e.date}</td>
                  <td className="p-3 text-gray-600">{e.time}</td>
                  <td className="p-3 text-gray-600">{e.reason}</td>
                  <td
                    className={`p-3 text-center font-bold ${
                      e.change.startsWith('+')
                        ? 'text-green-600'
                        : 'text-red-600'
                    }`}
                  >
                    {e.change}
                  </td>
                  <td className="p-3 text-right text-gray-600">{e.after}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="p-4 text-center text-gray-500">
                  {userId
                    ? 'No point‐change records found for you.'
                    : 'You’re not logged in yet.'}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="text-center mt-6">
        <Link href="/homepage" className="text-blue-500 hover:underline text-lg">
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
}

