import React, { useEffect, useState } from "react";
import { getOverviewMetrics } from "../api/metricsApi";
import MetricCards from "../components/MetricCards";
import { Line, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  LineElement,
  PointElement,
  ArcElement,
  Tooltip,
  Legend,
  Filler
} from "chart.js";
import { Activity, AlertTriangle, TrendingUp, Clock } from "lucide-react";

ChartJS.register(
  CategoryScale,
  LinearScale,
  LineElement,
  PointElement,
  ArcElement,
  Tooltip,
  Legend,
  Filler
);

export default function DashboardPage() {
  const [metrics, setMetrics] = useState(null);
  const [recentLogs, setRecentLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const headers = {
      "Content-Type": "application/json",
      ...(token && { "Authorization": `Bearer ${token}` })
    };

    Promise.all([
      getOverviewMetrics(),
      fetch("http://localhost:8080/api/v1/metrics/trends", { headers })
        .then(res => res.ok ? res.json() : [])
        .catch(() => [])
    ]).then(([metricsData, trendsData]) => {
      setMetrics(metricsData);
      setRecentLogs(trendsData.slice(-10) || []);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 font-medium">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (!metrics) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <AlertTriangle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <p className="text-gray-600 font-medium">Failed to load metrics</p>
        </div>
      </div>
    );
  }

  // Success Rate Chart Data
  const successRate = ((metrics.totalLogs - metrics.errorRequests) / metrics.totalLogs * 100).toFixed(1);
  const doughnutData = {
    labels: ["Success", "Errors"],
    datasets: [
      {
        data: [metrics.totalLogs - metrics.errorRequests, metrics.errorRequests],
        backgroundColor: ["#10B981", "#EF4444"],
        borderWidth: 0,
      }
    ]
  };

  // Recent Activity Line Chart
  const lineLabels = recentLogs.map(l => new Date(l.timestamp).toLocaleTimeString());
  const lineValues = recentLogs.map(l => l.count);

  const lineData = {
    labels: lineLabels,
    datasets: [
      {
        label: "Activity",
        data: lineValues,
        borderColor: "#3B82F6",
        backgroundColor: "rgba(59, 130, 246, 0.1)",
        fill: true,
        tension: 0.4,
        pointRadius: 4,
        pointBackgroundColor: "#3B82F6",
      }
    ]
  };

  const lineOptions = {
    responsive: true,
    maintainAspectRatio: false,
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

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
        labels: { padding: 20, font: { size: 13 } }
      }
    },
    cutout: "70%"
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
              <Activity className="w-8 h-8 text-blue-600" />
              System Overview
            </h1>
            <p className="text-gray-500 mt-1">Real-time monitoring dashboard</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500">Last updated</p>
            <p className="text-lg font-semibold text-gray-700">{new Date().toLocaleTimeString()}</p>
          </div>
        </div>

        {/* Metric Cards */}
        <MetricCards metrics={metrics} />

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Recent Activity Chart */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-lg p-6 border border-gray-200">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-blue-600" />
              <h3 className="text-xl font-bold text-gray-800">Recent Activity</h3>
            </div>
            <div className="h-64">
              <Line data={lineData} options={lineOptions} />
            </div>
          </div>

          {/* Success Rate */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
            <div className="flex items-center gap-2 mb-4">
              <Activity className="w-5 h-5 text-green-600" />
              <h3 className="text-xl font-bold text-gray-800">Success Rate</h3>
            </div>
            <div className="h-48 relative">
              <Doughnut data={doughnutData} options={doughnutOptions} />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <p className="text-3xl font-bold text-gray-800">{successRate}%</p>
                  <p className="text-sm text-gray-500">Success</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Slow Endpoints */}
          <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-xl shadow-lg p-6 border border-yellow-200">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Clock className="w-6 h-6 text-yellow-600" />
                <h3 className="text-lg font-bold text-gray-800">Slow Requests</h3>
              </div>
              <span className="text-3xl font-bold text-yellow-600">{metrics.slowRequests}</span>
            </div>
            <p className="text-sm text-gray-600">Requests exceeding latency threshold</p>
            {metrics.topSlowEndpoints && metrics.topSlowEndpoints[0] && (
              <div className="mt-4 pt-4 border-t border-yellow-200">
                <p className="text-xs text-gray-500 mb-1">Slowest Endpoint:</p>
                <p className="text-sm font-semibold text-gray-700 truncate">{metrics.topSlowEndpoints[0]._id}</p>
                <p className="text-xs text-yellow-600 mt-1">{metrics.topSlowEndpoints[0].avgLatency.toFixed(0)}ms avg</p>
              </div>
            )}
          </div>

          {/* Error Requests */}
          <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-xl shadow-lg p-6 border border-red-200">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-6 h-6 text-red-600" />
                <h3 className="text-lg font-bold text-gray-800">Error Requests</h3>
              </div>
              <span className="text-3xl font-bold text-red-600">{metrics.errorRequests}</span>
            </div>
            <p className="text-sm text-gray-600">Failed requests requiring attention</p>
            <div className="mt-4 pt-4 border-t border-red-200">
              <p className="text-xs text-gray-500 mb-1">Error Rate:</p>
              <p className="text-lg font-bold text-red-600">
                {((metrics.errorRequests / metrics.totalLogs) * 100).toFixed(2)}%
              </p>
            </div>
          </div>

          {/* Average Latency */}
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl shadow-lg p-6 border border-blue-200">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-6 h-6 text-blue-600" />
                <h3 className="text-lg font-bold text-gray-800">Avg Latency</h3>
              </div>
              <span className="text-3xl font-bold text-blue-600">{metrics.avgLatency.toFixed(0)}</span>
            </div>
            <p className="text-sm text-gray-600">Average response time (ms)</p>
            <div className="mt-4 pt-4 border-t border-blue-200">
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-500">Performance</span>
                <span className={`text-sm font-semibold ${
                  metrics.avgLatency < 200 ? "text-green-600" : 
                  metrics.avgLatency < 500 ? "text-yellow-600" : "text-red-600"
                }`}>
                  {metrics.avgLatency < 200 ? "Excellent" : 
                   metrics.avgLatency < 500 ? "Good" : "Needs Attention"}
                </span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}