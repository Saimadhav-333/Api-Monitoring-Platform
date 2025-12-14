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
import { BarChart3, PieChart, TrendingUp, Activity } from "lucide-react";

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
  const [loading, setLoading] = useState(true);

  // Get auth headers
  const getHeaders = () => {
    const token = localStorage.getItem("token");
    return {
      "Content-Type": "application/json",
      ...(token && { "Authorization": `Bearer ${token}` })
    };
  };

  // Load overview metrics
  useEffect(() => {
    setLoading(true);
    
    fetch("http://localhost:8080/api/v1/metrics/overview", { 
      headers: getHeaders() 
    })
      .then(res => res.json())
      .then(data => {
        setMetrics(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });

    fetchTrends();
  }, []);

  const fetchTrends = () => {
    let url = "http://localhost:8080/api/v1/metrics/trends";

    if (fromDate && toDate) {
      url += `?from=${fromDate}&to=${toDate}`;
    }

    fetch(url, { headers: getHeaders() })
      .then(res => res.json())
      .then(data => {
        if (!Array.isArray(data)) return setLogsOverTime([]);
        setLogsOverTime(data);
      })
      .catch(console.error);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 font-medium">Loading metrics...</p>
        </div>
      </div>
    );
  }

  if (!metrics) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <Activity className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <p className="text-gray-600 font-medium">Failed to load metrics</p>
        </div>
      </div>
    );
  }

  // Bar Chart Data
  const slowLabels = metrics.topSlowEndpoints.map(e => e._id);
  const slowValues = metrics.topSlowEndpoints.map(e => e.avgLatency);

  const barData = {
    labels: slowLabels,
    datasets: [
      {
        label: "Avg Latency (ms)",
        data: slowValues,
        backgroundColor: "rgba(59, 130, 246, 0.7)",
        borderColor: "rgba(59, 130, 246, 1)",
        borderWidth: 2,
        borderRadius: 8
      }
    ]
  };

  const barOptions = {
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "rgba(0, 0, 0, 0.8)",
        padding: 12,
        titleFont: { size: 14 },
        bodyFont: { size: 13 }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: { color: "rgba(0, 0, 0, 0.05)" }
      },
      x: {
        grid: { display: false }
      }
    }
  };

  // Pie Chart Data
  const pieData = {
    labels: ["Success", "Errors"],
    datasets: [
      {
        data: [
          metrics.totalLogs - metrics.errorRequests,
          metrics.errorRequests
        ],
        backgroundColor: ["#10B981", "#EF4444"],
        borderWidth: 0
      }
    ]
  };

  const pieOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: "bottom",
        labels: { padding: 20, font: { size: 13 } }
      }
    }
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
        borderColor: "#3B82F6",
        backgroundColor: "rgba(59, 130, 246, 0.1)",
        fill: true,
        tension: 0.4,
        pointRadius: 4,
        pointBackgroundColor: "#3B82F6"
      }
    ]
  };

  const lineOptions = {
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "rgba(0, 0, 0, 0.8)",
        padding: 12,
        titleFont: { size: 14 },
        bodyFont: { size: 13 }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: { color: "rgba(0, 0, 0, 0.05)" }
      },
      x: {
        grid: { display: false }
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
      <div className="max-w-7xl mx-auto space-y-6">

        {/* Header */}
        <div className="flex items-center gap-3">
          <BarChart3 className="w-8 h-8 text-blue-600" />
          <div>
            <h2 className="text-3xl font-bold text-gray-800">Metrics & Analytics</h2>
            <p className="text-gray-500 text-sm mt-1">Detailed performance insights</p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl shadow-lg p-6 border border-blue-200">
            <p className="text-sm text-blue-700 mb-1">Total Logs</p>
            <p className="text-3xl font-bold text-blue-900">{metrics.totalLogs}</p>
          </div>
          
          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl shadow-lg p-6 border border-green-200">
            <p className="text-sm text-green-700 mb-1">Avg Latency</p>
            <p className="text-3xl font-bold text-green-900">{metrics.avgLatency.toFixed(0)}ms</p>
          </div>
          
          <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-xl shadow-lg p-6 border border-yellow-200">
            <p className="text-sm text-yellow-700 mb-1">Slow Requests</p>
            <p className="text-3xl font-bold text-yellow-900">{metrics.slowRequests}</p>
          </div>
          
          <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-xl shadow-lg p-6 border border-red-200">
            <p className="text-sm text-red-700 mb-1">Error Requests</p>
            <p className="text-3xl font-bold text-red-900">{metrics.errorRequests}</p>
          </div>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Bar Chart */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
            <div className="flex items-center gap-2 mb-6">
              <BarChart3 className="w-5 h-5 text-blue-600" />
              <h3 className="text-xl font-bold text-gray-800">Top Slow Endpoints</h3>
            </div>
            <Bar data={barData} options={barOptions} />
          </div>

          {/* Pie Chart */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
            <div className="flex items-center gap-2 mb-6">
              <PieChart className="w-5 h-5 text-green-600" />
              <h3 className="text-xl font-bold text-gray-800">Success vs Errors</h3>
            </div>
            <Pie data={pieData} options={pieOptions} />
          </div>
        </div>

        {/* Trends Chart */}
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className="w-5 h-5 text-purple-600" />
            <h3 className="text-xl font-bold text-gray-800">Logs Over Time</h3>
          </div>

          {/* Date Filters */}
          <div className="flex flex-wrap gap-3 mb-6">
            <div className="flex-1 min-w-[200px]">
              <label className="block text-sm font-medium text-gray-700 mb-1">From Date</label>
              <input 
                type="datetime-local" 
                className="w-full border-2 border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                value={fromDate} 
                onChange={e => setFromDate(e.target.value)} 
              />
            </div>

            <div className="flex-1 min-w-[200px]">
              <label className="block text-sm font-medium text-gray-700 mb-1">To Date</label>
              <input 
                type="datetime-local" 
                className="w-full border-2 border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                value={toDate} 
                onChange={e => setToDate(e.target.value)} 
              />
            </div>

            <div className="flex items-end">
              <button 
                onClick={fetchTrends}
                className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all shadow-md font-medium"
              >
                Apply Filter
              </button>
            </div>
          </div>

          {/* Line Chart */}
          <Line data={lineData} options={lineOptions} />
        </div>

      </div>
    </div>
  );
}