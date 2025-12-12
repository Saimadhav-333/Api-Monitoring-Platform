import React, { useEffect, useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  LineElement,
  BarElement,
  PointElement,
  Tooltip,
  Legend,
  ArcElement
} from "chart.js";
import { Line, Bar, Pie } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  LineElement,
  BarElement,
  PointElement,
  Tooltip,
  Legend,
  ArcElement
);

export default function MetricsPage() {
  const [metrics, setMetrics] = useState(null);
  const [logsOverTime, setLogsOverTime] = useState([]);
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  // Load overview metrics
  useEffect(() => {
    fetch("http://localhost:8080/api/v1/metrics/overview")
      .then(res => res.json())
      .then(setMetrics)
      .catch(console.error);

    fetchTrends();
  }, []);

  const fetchTrends = () => {
    let url = "http://localhost:8080/api/v1/metrics/trends";

    if (fromDate && toDate) {
      url += `?from=${fromDate}&to=${toDate}`;
    }

    fetch(url)
      .then(res => res.json())
      .then(data => {
        if (!Array.isArray(data)) return setLogsOverTime([]);
        setLogsOverTime(data);
      })
      .catch(console.error);
  };

  if (!metrics) return <p>Loading...</p>;

  // Bar Chart Data
  const slowLabels = metrics.topSlowEndpoints.map(e => e._id);
  const slowValues = metrics.topSlowEndpoints.map(e => e.avgLatency);

  const barData = {
    labels: slowLabels,
    datasets: [
      {
        label: "Avg Latency (ms)",
        data: slowValues,
        backgroundColor: "rgba(54,162,235,0.6)"
      }
    ]
  };

  // Pie Chart Data
  const pieData = {
    labels: ["Errors", "Success"],
    datasets: [
      {
        data: [
          metrics.errorRequests,
          metrics.totalLogs - metrics.errorRequests
        ],
        backgroundColor: ["#FF4C4C", "#4CAF50"]
      }
    ]
  };

  // Trend Line Chart
  const lineLabels = logsOverTime.map(l =>
    new Date(l.timestamp).toLocaleTimeString()
  );
  const lineValues = logsOverTime.map(l => l.count);

  const lineData = {
    labels: lineLabels,
    datasets: [
      {
        label: "Logs Per Minute",
        data: lineValues,
        borderColor: "blue",
        fill: false
      }
    ]
  };

  return (
    <div className="space-y-6">

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-gray-100 p-4 rounded shadow">Total Logs: <b>{metrics.totalLogs}</b></div>
        <div className="bg-gray-100 p-4 rounded shadow">Avg Latency: <b>{metrics.avgLatency}</b></div>
        <div className="bg-gray-100 p-4 rounded shadow">Slow Requests: <b>{metrics.slowRequests}</b></div>
        <div className="bg-gray-100 p-4 rounded shadow">Error Requests: <b>{metrics.errorRequests}</b></div>
      </div>

      {/* Bar Chart */}
      <div className="bg-white p-4 rounded shadow">
        <h3 className="text-xl mb-4">Top Slow Endpoints</h3>
        <Bar data={barData} />
      </div>

      {/* Pie Chart */}
      <div className="bg-white p-4 rounded shadow">
        <h3 className="text-xl mb-4">Success vs Errors</h3>
        <Pie data={pieData} />
      </div>

      {/* Trends */}
      <div className="bg-white p-4 rounded shadow">
        <h3 className="text-xl mb-4">Logs Over Time</h3>

        <div className="flex gap-4 mb-4">
          <input type="datetime-local" className="border p-2"
            value={fromDate} onChange={e => setFromDate(e.target.value)} />

          <input type="datetime-local" className="border p-2"
            value={toDate} onChange={e => setToDate(e.target.value)} />

          <button onClick={fetchTrends}
            className="px-4 py-2 bg-blue-500 text-white rounded">
            Apply Filter
          </button>
        </div>

        <Line data={lineData} />
      </div>
    </div>
  );
}
