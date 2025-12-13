import React, { useEffect, useState } from "react";

const BASE_URL = "http://localhost:8080/api/v1/logs/search";

export default function LogsPage() {
  const [logs, setLogs] = useState([]);
  const [page, setPage] = useState(0);
  const [size] = useState(10);
  const [totalPages, setTotalPages] = useState(0);

  // Filters
  const [serviceName, setServiceName] = useState("");
  const [endpoint, setEndpoint] = useState("");
  const [statusCode, setStatusCode] = useState("");
  const [minLatency, setMinLatency] = useState("");
  const [maxLatency, setMaxLatency] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  const fetchLogs = () => {
    const params = new URLSearchParams();

    if (serviceName) params.append("serviceName", serviceName);
    if (endpoint) params.append("endpoint", endpoint);
    if (statusCode) params.append("statusCode", statusCode);
    if (minLatency) params.append("minLatency", minLatency);
    if (maxLatency) params.append("maxLatency", maxLatency);
    if (from) params.append("from", new Date(from).toISOString());
    if (to) params.append("to", new Date(to).toISOString());

    params.append("page", page);
    params.append("size", size);

    fetch(`${BASE_URL}?${params.toString()}`)
      .then(res => res.json())
      .then(data => {
        setLogs(data.content || []);
        setTotalPages(data.totalPages || 0);
      })
      .catch(err => console.error("Logs fetch error:", err));
  };

  useEffect(() => {
    fetchLogs();
  }, [page]);

  return (
    <div className="p-6 space-y-4">
      <h2 className="text-2xl font-bold">API Logs</h2>

      {/* Filters */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        <input placeholder="Service Name" value={serviceName} onChange={e => setServiceName(e.target.value)} className="border p-2" />
        <input placeholder="Endpoint" value={endpoint} onChange={e => setEndpoint(e.target.value)} className="border p-2" />
        <input placeholder="Status Code" value={statusCode} onChange={e => setStatusCode(e.target.value)} className="border p-2" />
        <input placeholder="Min Latency (ms)" value={minLatency} onChange={e => setMinLatency(e.target.value)} className="border p-2" />
        <input placeholder="Max Latency (ms)" value={maxLatency} onChange={e => setMaxLatency(e.target.value)} className="border p-2" />
        <input type="datetime-local" value={from} onChange={e => setFrom(e.target.value)} className="border p-2" />
        <input type="datetime-local" value={to} onChange={e => setTo(e.target.value)} className="border p-2" />
      </div>

      <button
        className="bg-blue-600 text-white px-4 py-2 rounded"
        onClick={() => {
          setPage(0);
          fetchLogs();
        }}
      >
        Apply Filters
      </button>

      {/* Logs Table */}
      <div className="overflow-x-auto">
        <table className="w-full border mt-4">
          <thead className="bg-gray-200">
            <tr>
              <th className="border p-2">Service</th>
              <th className="border p-2">Endpoint</th>
              <th className="border p-2">Method</th>
              <th className="border p-2">Status</th>
              <th className="border p-2">Latency (ms)</th>
              <th className="border p-2">Time</th>
            </tr>
          </thead>
          <tbody>
            {logs.map(log => (
              <tr key={log.id}>
                <td className="border p-2">{log.serviceName}</td>
                <td className="border p-2">{log.endpoint}</td>
                <td className="border p-2">{log.method}</td>
                <td className={`border p-2 ${log.statusCode >= 500 ? "text-red-600" : ""}`}>
                  {log.statusCode}
                </td>
                <td className="border p-2">{log.latencyMs}</td>
                <td className="border p-2">
                  {new Date(log.timestamp).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex gap-4 items-center">
        <button
          disabled={page === 0}
          onClick={() => setPage(p => p - 1)}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          Prev
        </button>

        <span>Page {page + 1} of {totalPages}</span>

        <button
          disabled={page + 1 >= totalPages}
          onClick={() => setPage(p => p + 1)}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}
