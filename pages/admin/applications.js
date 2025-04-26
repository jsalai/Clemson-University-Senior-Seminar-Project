// pages/admin/applications.js
import { useState, useEffect } from "react";
import { useRouter }            from "next/router";

export default function AdminApplications() {
  const router = useRouter();

  const [sponsors, setSponsors]               = useState([]);
  const [selectedSponsor, setSelectedSponsor] = useState("");
  const [apps, setApps]                       = useState([]);
  const [loadingSponsors, setLoadingSponsors] = useState(true);
  const [loadingApps, setLoadingApps]         = useState(false);
  const [error, setError]                     = useState(null);

  // 1) Guard: sessionStorage first, then localStorage
  useEffect(() => {
    const raw =
      sessionStorage.getItem("userSession") ??
      localStorage.getItem("userSession");
    if (!raw) return router.replace("/login");
    const sess = JSON.parse(raw);
    if (sess.role !== "admin") return router.replace("/login");
  }, [router]);

  // 2) Load sponsors list
  useEffect(() => {
    fetch("/api/sponsors")
      .then((res) => {
        if (!res.ok) throw new Error(`Status ${res.status}`);
        return res.json();
      })
      .then((data) => {
        setSponsors(data);
        setLoadingSponsors(false);
      })
      .catch((err) => {
        console.error("Failed to load sponsors:", err);
        setSponsors([]);
        setLoadingSponsors(false);
      });
  }, []);

  // 3) Load applications whenever the sponsor selection changes
  useEffect(() => {
    setLoadingApps(true);
    setError(null);

    // Build URL: if you picked one, add ?sponsor_id=…,
    // otherwise call the same route without params (we’ll update the API to return all)
    const url = selectedSponsor
      ? `/api/driver-applications?sponsor_id=${selectedSponsor}`
      : `/api/driver-applications`;

    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(`Status ${res.status}`);
        return res.json();
      })
      .then((data) => {
        setApps(Array.isArray(data) ? data : []);
        setLoadingApps(false);
      })
      .catch((err) => {
        console.error("Error loading applications:", err);
        setError("Could not load applications.");
        setLoadingApps(false);
      });
  }, [selectedSponsor]);

  // 4) Prompt + PATCH for Accept/Reject
  const capitalize = (s) => s[0].toUpperCase() + s.slice(1);
  const updateStatus = async (id, newStatus) => {
    const reason = prompt(
      `Please enter a reason for "${capitalize(newStatus)}":`
    );
    if (reason === null) return; // user cancelled

    const res = await fetch(`/api/driver-applications/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus, reason }),
    });

    if (res.ok) {
      setApps((prev) =>
        prev.map((a) =>
          a.id === id ? { ...a, status: newStatus, reason } : a
        )
      );
    } else {
      console.error("Failed to update:", await res.text());
      alert("Failed to save decision.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8 text-gray-900">
      <h1 className="text-3xl font-bold mb-4">Driver Applications</h1>

      {/* Sponsor selector */}
      <div className="mb-6">
        <label htmlFor="sponsor" className="block text-lg font-medium mb-2">
          Select Sponsor (leave blank for All)
        </label>
        <select
          id="sponsor"
          className="w-72 p-2 border rounded text-gray-900"
          value={selectedSponsor}
          onChange={(e) => setSelectedSponsor(e.target.value)}
        >
          <option value="">— All Sponsors —</option>
          {loadingSponsors ? (
            <option disabled>Loading sponsors…</option>
          ) : (
            sponsors.map((s) => (
              <option key={s.sponsor_id} value={s.sponsor_id}>
                {s.name}
              </option>
            ))
          )}
        </select>
      </div>

      {/* Loading / error / empty states */}
      {loadingApps ? (
        <p>Loading applications…</p>
      ) : error ? (
        <p className="text-red-600">{error}</p>
      ) : apps.length === 0 ? (
        <p className="italic text-gray-600">No applications found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full bg-white rounded shadow overflow-hidden text-left">
            <thead className="bg-gray-200 text-gray-700 text-sm">
              <tr>
                <th className="px-4 py-2">Driver</th>
                <th className="px-4 py-2">Sponsor</th>
                <th className="px-4 py-2">Name</th>
                <th className="px-4 py-2">Reason</th>
                <th className="px-4 py-2">Status</th>
              </tr>
            </thead>
            <tbody className="text-gray-800">
              {apps.map((a) => (
                <tr key={a.id} className="border-t hover:bg-gray-50">
                  <td className="px-4 py-2">{a.driver_name}</td>
                  <td className="px-4 py-2">{a.sponsor_name || "—"}</td>
                  <td className="px-4 py-2">{a.info.name}</td>
                  <td className="px-4 py-2">{a.reason || "—"}</td>
                  <td className="px-4 py-2">
                    <select
                      className="p-1 border rounded"
                      value={a.status}
                      onChange={(e) =>
                        updateStatus(a.id, e.target.value)
                      }
                    >
                      <option value={a.status} disabled>
                        {capitalize(a.status)}
                      </option>
                      {["accepted", "rejected"]
                        .filter((opt) => opt !== a.status)
                        .map((opt) => (
                          <option key={opt} value={opt}>
                            {capitalize(opt)}
                          </option>
                        ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

