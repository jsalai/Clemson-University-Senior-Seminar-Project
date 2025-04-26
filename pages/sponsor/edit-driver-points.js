import { useState, useEffect } from "react";
import { useRouter } from "next/router";

export default function EditDriverPoints() {
  const router = useRouter();
  const [sponsorId, setSponsorId] = useState(null);
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [form, setForm] = useState({});

  useEffect(() => {
    const raw = sessionStorage.getItem("userSession") ?? localStorage.getItem("userSession");
    if (!raw) return router.replace("/login");

    let sess;
    try {
      sess = JSON.parse(raw);
    } catch {
      return router.replace("/login");
    }

    if (sess.role !== "sponsor_user" || !sess.sponsor_id) {
      return router.replace("/login");
    }

    setSponsorId(sess.sponsor_id);
    fetchDrivers(sess.sponsor_id);
  }, [router]);

  function fetchDrivers(spId) {
    setLoading(true);
    setError(null);

    fetch(`/api/driver-sponsors?sponsor_id=${spId}`)
      .then((res) => {
        if (!res.ok) throw new Error(res.statusText);
        return res.json();
      })
      .then((data) => {
        setDrivers(data);
        const init = {};
        data.forEach((d) => {
          init[d.user_id] = {
            changeType: "addition",
            points: "",
            reason: "",
          };
        });
        setForm(init);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to load drivers:", err);
        setError("Could not load drivers.");
        setLoading(false);
      });
  }

  function handleField(driverId, field, value) {
    setForm((prev) => ({
      ...prev,
      [driverId]: { ...prev[driverId], [field]: value },
    }));
  }

  async function handleSubmit(driverId) {
    const { changeType, points, reason } = form[driverId];
    if (!points || !reason) {
      return alert("Please enter points AND a reason.");
    }

    const numericPoints = Math.abs(parseInt(points, 10));
    const adjustedPoints = changeType === "deduction" ? -numericPoints : numericPoints;

    try {
      const res = await fetch("/api/points/transaction", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: driverId,
          sponsor_user_id: sponsorId,
          changeAmount: adjustedPoints,
          changeType,
          reason,
        }),
      });
      if (!res.ok) throw new Error(await res.text());
      fetchDrivers(sponsorId);
      alert("Points updated!");
    } catch (err) {
      console.error("Error updating points:", err);
      alert("Failed to update points.");
    }
  }

  if (loading) return <p className="p-8 text-center">Loading drivers…</p>;
  if (error) return <p className="p-8 text-center text-red-600">{error}</p>;

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-2xl font-bold mb-6 text-gray-900">Edit a Driver’s Points</h1>
      <div className="overflow-x-auto">
        <table className="w-full bg-white rounded shadow overflow-hidden text-left">
          <thead className="bg-gray-200">
            <tr>
              <th className="px-4 py-2 text-gray-800">Driver</th>
              <th className="px-4 py-2 text-gray-800">+/–</th>
              <th className="px-4 py-2 text-gray-800">Points</th>
              <th className="px-4 py-2 text-gray-800">Reason</th>
              <th className="px-4 py-2 text-gray-800">Action</th>
            </tr>
          </thead>
          <tbody>
            {drivers.length === 0 && (
              <tr>
                <td colSpan="5" className="px-4 py-6 text-center text-gray-600">
                  No sponsored drivers found.
                </td>
              </tr>
            )}
            {drivers.map((d) => (
              <tr key={d.user_id} className="border-t hover:bg-gray-50">
                <td className="px-4 py-2 text-gray-900">{d.username}</td>
                <td className="px-4 py-2">
                  <select
                    value={form[d.user_id].changeType}
                    onChange={(e) => handleField(d.user_id, "changeType", e.target.value)}
                    className="p-1 border rounded text-gray-900"
                  >
                    <option value="addition">+</option>
                    <option value="deduction">−</option>
                  </select>
                </td>
                <td className="px-4 py-2">
                  <input
                    type="number"
                    value={form[d.user_id].points}
                    onChange={(e) => handleField(d.user_id, "points", e.target.value)}
                    className="w-20 p-1 border rounded text-gray-900"
                    min="1"
                  />
                </td>
                <td className="px-4 py-2">
                  <input
                    type="text"
                    value={form[d.user_id].reason}
                    onChange={(e) => handleField(d.user_id, "reason", e.target.value)}
                    className="w-full p-1 border rounded text-gray-900"
                    placeholder="Why?"
                  />
                </td>
                <td className="px-4 py-2">
                  <button
                    onClick={() => handleSubmit(d.user_id)}
                    className="px-4 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
                  >
                    Submit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

