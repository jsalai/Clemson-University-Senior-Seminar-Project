import { useEffect, useState } from "react";
import { useRouter } from "next/router";

export default function ReportsPage() {
  const router = useRouter();
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchLogs() {
      try {
        const res = await fetch("/api/reports/audit-logs");
        const result = await res.json();
        if (result.success) {
          setLogs(result.data);
        } else {
          console.error("Failed to load audit logs:", result.message);
        }
      } catch (error) {
        console.error("Error fetching audit logs:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchLogs();
  }, []);

  return (
    <div className="p-8">
      {/* Back Button */}
      <button
        onClick={() => router.push("/adminDash")}
        className="mb-6 px-4 py-2 bg-gray-800 text-white rounded hover:bg-gray-700"
      >
        ← Back to Admin Dashboard
      </button>

      <h1 className="text-3xl font-bold mb-6">Audit Logs Report</h1>

      {loading ? (
        <p className="text-gray-600">Loading...</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-300 text-sm">
            <thead className="bg-gray-100 text-left">
              <tr>
                <th className="px-4 py-2 border">ID</th>
                <th className="px-4 py-2 border">User ID</th>
                <th className="px-4 py-2 border">Action</th>
                <th className="px-4 py-2 border">Status</th>
                <th className="px-4 py-2 border">Description</th>
                <th className="px-4 py-2 border">IP Address</th>
                <th className="px-4 py-2 border">Timestamp</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((log) => (
                <tr key={log.id} className="hover:bg-gray-50">
                  <td className="px-4 py-2 border">{log.id}</td>
                  <td className="px-4 py-2 border">{log.user_id ?? "Anonymous"}</td>
                  <td className="px-4 py-2 border">{log.action_type}</td>
                  <td className="px-4 py-2 border">{log.action_status}</td>
                  <td className="px-4 py-2 border">{log.action_description}</td>
                  <td className="px-4 py-2 border">{log.ip_address}</td>
                  <td className="px-4 py-2 border">
                    {new Date(log.created_at).toLocaleString()}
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
