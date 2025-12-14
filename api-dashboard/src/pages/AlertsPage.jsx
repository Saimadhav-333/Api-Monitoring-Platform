import React, { useEffect, useState } from "react";
import { AlertTriangle, CheckCircle, Bell, Clock, TrendingUp, X } from "lucide-react";
import { hasAccess } from "../auth/useRole";

/**
 * Derive severity from backend alert type
 */
const getSeverity = (type) => {
  if (type === "error") return "CRITICAL";
  if (type === "slow") return "WARNING";
  return "INFO";
};

const getSeverityStyles = (severity) => {
  if (severity === "CRITICAL") {
    return {
      bg: "bg-red-50 border-red-200",
      badge: "bg-red-100 text-red-800 border-red-300",
      icon: <AlertTriangle className="w-5 h-5 text-red-600" />
    };
  }
  if (severity === "WARNING") {
    return {
      bg: "bg-yellow-50 border-yellow-200",
      badge: "bg-yellow-100 text-yellow-800 border-yellow-300",
      icon: <Clock className="w-5 h-5 text-yellow-600" />
    };
  }
  return {
    bg: "bg-blue-50 border-blue-200",
    badge: "bg-blue-100 text-blue-800 border-blue-300",
    icon: <Bell className="w-5 h-5 text-blue-600" />
  };
};

export default function AlertsPage() {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all"); // all, open, acknowledged

  // -------------------------------
  // FETCH ALERTS
  // -------------------------------
  const fetchAlerts = () => {
    setLoading(true);
    const token = localStorage.getItem("token");
    const headers = {
      "Content-Type": "application/json",
      ...(token && { "Authorization": `Bearer ${token}` })
    };

    fetch("http://localhost:8080/api/v1/alerts", { headers })
      .then((res) => res.json())
      .then((data) => {
        setAlerts(data || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch alerts:", err);
        setLoading(false);
      });
  };

  // -------------------------------
  // ACKNOWLEDGE ALERT
  // -------------------------------
  const acknowledgeAlert = (id) => {
    const token = localStorage.getItem("token");
    const headers = {
      "Content-Type": "application/json",
      ...(token && { "Authorization": `Bearer ${token}` })
    };

    fetch(`http://localhost:8080/api/v1/alerts/ack/${id}`, {
      method: "POST",
      headers
    }).then(() => fetchAlerts());
  };

  useEffect(() => {
    fetchAlerts();
  }, []);

  // Filter alerts
  const filteredAlerts = alerts.filter(alert => {
    if (filter === "open") return !alert.acknowledged;
    if (filter === "acknowledged") return alert.acknowledged;
    return true;
  });

  // Stats
  const stats = {
    total: alerts.length,
    critical: alerts.filter(a => a.type === "error").length,
    warning: alerts.filter(a => a.type === "slow").length,
    open: alerts.filter(a => !a.acknowledged).length,
    acknowledged: alerts.filter(a => a.acknowledged).length
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 font-medium">Loading alerts...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-red-500 to-orange-500 p-3 rounded-xl shadow-lg">
              <Bell className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-800">System Alerts</h2>
              <p className="text-gray-500 text-sm mt-1">Monitor and acknowledge system alerts</p>
            </div>
          </div>
          
          <button
            onClick={fetchAlerts}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors shadow-sm"
          >
            <TrendingUp className="w-4 h-4" />
            Refresh
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div className="bg-white rounded-xl shadow-md p-4 border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total</p>
                <p className="text-2xl font-bold text-gray-800">{stats.total}</p>
              </div>
              <Bell className="w-8 h-8 text-gray-400" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-xl shadow-md p-4 border border-red-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-red-700">Critical</p>
                <p className="text-2xl font-bold text-red-800">{stats.critical}</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-red-500" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-xl shadow-md p-4 border border-yellow-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-yellow-700">Warning</p>
                <p className="text-2xl font-bold text-yellow-800">{stats.warning}</p>
              </div>
              <Clock className="w-8 h-8 text-yellow-500" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl shadow-md p-4 border border-orange-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-orange-700">Open</p>
                <p className="text-2xl font-bold text-orange-800">{stats.open}</p>
              </div>
              <X className="w-8 h-8 text-orange-500" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl shadow-md p-4 border border-green-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-green-700">Acknowledged</p>
                <p className="text-2xl font-bold text-green-800">{stats.acknowledged}</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-500" />
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="bg-white rounded-xl shadow-md p-1 border border-gray-200 inline-flex">
          <button
            onClick={() => setFilter("all")}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              filter === "all"
                ? "bg-blue-600 text-white shadow-md"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            All ({stats.total})
          </button>
          <button
            onClick={() => setFilter("open")}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              filter === "open"
                ? "bg-blue-600 text-white shadow-md"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            Open ({stats.open})
          </button>
          <button
            onClick={() => setFilter("acknowledged")}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              filter === "acknowledged"
                ? "bg-blue-600 text-white shadow-md"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            Acknowledged ({stats.acknowledged})
          </button>
        </div>

        {/* Alerts List */}
        {filteredAlerts.length === 0 ? (
          <div className="bg-white rounded-xl shadow-lg p-12 border border-gray-200 text-center">
            <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-800 mb-2">
              {filter === "all" ? "No Alerts" : filter === "open" ? "No Open Alerts" : "No Acknowledged Alerts"}
            </h3>
            <p className="text-gray-500">
              {filter === "all" ? "Everything is running smoothly! 🎉" : ""}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredAlerts.map((alert) => {
              const severity = getSeverity(alert.type);
              const styles = getSeverityStyles(severity);

              return (
                <div
                  key={alert.id}
                  className={`bg-white rounded-xl shadow-md border-2 ${styles.bg} p-6 hover:shadow-lg transition-shadow`}
                >
                  <div className="flex items-start justify-between gap-4">
                    {/* Left Side - Icon & Info */}
                    <div className="flex items-start gap-4 flex-1">
                      <div className="mt-1">
                        {styles.icon}
                      </div>
                      
                      <div className="flex-1 space-y-3">
                        {/* Header */}
                        <div className="flex items-start gap-3 flex-wrap">
                          <span className={`inline-flex px-3 py-1 rounded-full text-xs font-bold border ${styles.badge}`}>
                            {severity}
                          </span>
                          <span className="inline-flex px-3 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-800 border border-gray-200">
                            {alert.type.toUpperCase()}
                          </span>
                          {alert.acknowledged ? (
                            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800 border border-green-200">
                              <CheckCircle className="w-3 h-3" />
                              ACKNOWLEDGED
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-800 border border-red-200">
                              <X className="w-3 h-3" />
                              OPEN
                            </span>
                          )}
                        </div>

                        {/* Service & Endpoint */}
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-sm font-semibold text-gray-700">Service:</span>
                            <span className="text-sm text-gray-900 font-medium">{alert.serviceName}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-semibold text-gray-700">Endpoint:</span>
                            <span className="text-sm font-mono text-gray-900">{alert.endpoint}</span>
                          </div>
                        </div>

                        {/* Message */}
                        <div className="bg-white bg-opacity-60 rounded-lg p-3 border border-gray-200">
                          <p className="text-sm text-gray-800">{alert.message}</p>
                        </div>

                        {/* Stats Row */}
                        <div className="grid grid-cols-3 gap-4 pt-2">
                          <div>
                            <p className="text-xs text-gray-500">Occurrences</p>
                            <p className="text-lg font-bold text-gray-800">{alert.occurrences}</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">First Seen</p>
                            <p className="text-sm font-medium text-gray-700">
                              {alert.firstSeen ? new Date(alert.firstSeen).toLocaleString() : "-"}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">Last Seen</p>
                            <p className="text-sm font-medium text-gray-700">
                              {alert.lastSeen ? new Date(alert.lastSeen).toLocaleString() : "-"}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Right Side - Action Button */}
                    {!alert.acknowledged && hasAccess("alertAck") && (
                      <button
                        onClick={() => acknowledgeAlert(alert.id)}
                        className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all shadow-md font-medium whitespace-nowrap"
                      >
                        <CheckCircle className="w-4 h-4" />
                        Acknowledge
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
}