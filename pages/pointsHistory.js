import Link from "next/link";

export default function PointsHistory() {
  const pointsChanges = [
    { date: "2024-07-01", behavior: "Completed a safe driving challenge", change: "+", amount: "+20", total: 820 },
    { date: "2024-07-03", behavior: "Ran a red light", change: "-", amount: "-15", total: 805 },
    { date: "2024-07-05", behavior: "Used turn signals properly", change: "+", amount: "+5", total: 810 },
    { date: "2024-07-07", behavior: "Tailgating another vehicle", change: "-", amount: "-10", total: 800 },
    { date: "2024-07-10", behavior: "Followed speed limits all week", change: "+", amount: "+30", total: 830 }
  ];

  return (
    <div className="bg-gray-100 min-h-screen p-8">
      <h1 className="text-3xl text-gray-800 font-bold text-center mb-6">Points History</h1>
      
      <div className="max-w-5xl mx-auto bg-white shadow-md rounded-lg p-6">
        <table className="w-full border-collapse border border-gray-200">
          <thead>
            <tr className="bg-gray-300">
              <th className="border border-gray-200 p-3 text-left text-gray-700">Date</th>
              <th className="border border-gray-200 p-3 text-left text-gray-700">Behavior</th>
              <th className="border border-gray-200 p-3 text-center text-gray-700">Change</th>
              <th className="border border-gray-200 p-3 text-right text-gray-700">Total Points</th>
            </tr>
          </thead>
          <tbody>
            {pointsChanges.map((entry, index) => (
              <tr key={index} className="border border-gray-200">
                <td className="border border-gray-200 p-3 text-gray-500">{entry.date}</td>
                <td className="border border-gray-200 p-3 text-gray-500">{entry.behavior}</td>
                <td className={`border border-gray-200 p-3 text-center font-bold ${entry.change === '+' ? 'text-green-600' : 'text-red-600'}`}>{entry.amount}</td>
                <td className="border border-gray-200 p-3 text-right text-gray-500">{entry.total}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="text-center mt-6">
        <Link href="/homepage" className="text-blue-500 hover:underline text-lg">Back to Dashboard</Link>
      </div>
    </div>
  );
}
