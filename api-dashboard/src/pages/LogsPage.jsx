import { useEffect, useState } from "react";

export default function LogsPage() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/api/v1/logs")
      .then(res => res.json())
      .then(data => setLogs(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">API Logs</h1>

      <table className="w-full border">
        <thead className="bg-gray-200">
          <tr>
            <th className="border p-2">Service</th>
            <th className="border p-2">Endpoint</th>
            <th className="border p-2">Status</th>
            <th className="border p-2">Latency</th>
            <th className="border p-2">Timestamp</th>
          </tr>
        </thead>
        <tbody>
          {logs.map((log, idx) => (
            <tr key={idx} className="border">
              <td className="border p-2">{log.serviceName}</td>
              <td className="border p-2">{log.endpoint}</td>
              <td className="border p-2">{log.statusCode}</td>
              <td className="border p-2">{log.latencyMs} ms</td>
              <td className="border p-2">{log.timestamp}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
