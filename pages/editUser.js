// pages/editUser.js

import { useState } from "react";
import { useRouter } from "next/router";

export default function EditUser() {
  const [search, setSearch]     = useState("");
  const [users, setUsers]       = useState([]);
  const [loading, setLoading]   = useState(false);
  const router                  = useRouter();

  const doSearch = async () => {
    if (!search) return;
    setLoading(true);
    const res = await fetch(
      `/api/users?search=${encodeURIComponent(search)}`
    );
    const data = await res.json();
    setUsers(data);
    setLoading(false);
  };

  const updateField = async (id, field, value) => {
    await fetch(`/api/users/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ [field]: value }),
    });
    setUsers((prev) =>
      prev.map((u) => (u.user_id === id ? { ...u, [field]: value } : u))
    );
  };

  // ensure only admins
  useEffect(() => {
    const raw = localStorage.getItem("userSession");
    if (!raw) return router.replace("/login");
    const sess = JSON.parse(raw);
    if (sess.role !== "admin") return router.replace("/login");
  }, [router]);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-2xl font-bold mb-6">Edit User</h1>

      <div className="mb-4 flex">
        <input
          type="text"
          placeholder="Search by username or email"
          className="flex-grow p-2 border rounded"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button
          onClick={doSearch}
          className="ml-2 px-4 py-2 bg-blue-600 text-white rounded"
        >
          {loading ? "…" : "Search"}
        </button>
      </div>

      {users.length > 0 && (
        <table className="w-full bg-white rounded shadow overflow-hidden text-left">
          <thead className="bg-gray-200 text-sm text-gray-700">
            <tr>
              <th className="px-4 py-2">Username</th>
              <th className="px-4 py-2">Email</th>
              <th className="px-4 py-2">Role</th>
              <th className="px-4 py-2">Sponsor ID</th>
            </tr>
          </thead>
          <tbody className="text-gray-800">
            {users.map((u) => (
              <tr key={u.user_id} className="border-t hover:bg-gray-50">
                <td className="px-4 py-2">{u.username}</td>
                <td className="px-4 py-2">{u.email}</td>
                <td className="px-4 py-2">
                  <select
                    value={u.role}
                    onChange={(e) =>
                      updateField(u.user_id, "role", e.target.value)
                    }
                    className="p-1 border rounded"
                  >
                    <option value="admin">Admin</option>
                    <option value="driver">Driver</option>
                    <option value="sponsor_user">Sponsor User</option>
                  </select>
                </td>
                <td className="px-4 py-2">
                  <input
                    type="number"
                    value={u.sponsor_id || ""}
                    onChange={(e) =>
                      updateField(u.user_id, "sponsor_id", e.target.value)
                    }
                    className="w-20 p-1 border rounded"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
);
}

