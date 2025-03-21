import Link from "next/link";

export default function DrivingGoals() {
  const goodDrivingRules = [
    { rule: "Follow speed limits", points: "+10" },
    { rule: "Use turn signals", points: "+5" },
    { rule: "Maintain safe following distance", points: "+8" },
    { rule: "Yield to pedestrians", points: "+7" },
    { rule: "Complete full stops at stop signs", points: "+6" }
  ];

  const badDrivingRules = [
    { rule: "Running a red light", points: "-20" },
    { rule: "Not wearing a seatbelt", points: "-10" },
    { rule: "Using phone while driving", points: "-15" },
    { rule: "Tailgating other vehicles", points: "-12" },
    { rule: "Illegal lane changes", points: "-8" }
  ];

  return (
    <div className="bg-gray-100 min-h-screen p-8">
      <h1 className="text-3xl text-gray-800 font-bold text-center mb-6">Driving Goals</h1>
      
      <div className="max-w-4xl mx-auto bg-white shadow-md rounded-lg p-6">
        <h2 className="text-2xl font-semibold text-green-700 mb-4">Good Driving Practices</h2>
        <ul className="mb-6">
          {goodDrivingRules.map((item, index) => (
            <li key={index} className="flex justify-between p-3 border-b border-gray-200">
              <span className="text-gray-700">{item.rule}</span>
              <span className="text-green-600 font-semibold">{item.points}</span>
            </li>
          ))}
        </ul>
      
        <h2 className="text-2xl font-semibold text-red-700 mb-4">Bad Driving Habits</h2>
        <ul>
          {badDrivingRules.map((item, index) => (
            <li key={index} className="flex justify-between p-3 border-b border-gray-200">
              <span className="text-gray-700">{item.rule}</span>
              <span className="text-red-600 font-semibold">{item.points}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="text-center mt-6">
        <Link href="/homepage" className="text-blue-500 hover:underline text-lg">Back to Dashboard</Link>
      </div>
    </div>
  );
}
