import React, { useEffect, useState } from "react";

/**
 * Derive severity from backend alert type
 */
const getSeverity = (type) => {
  if (type === "error") return "CRITICAL";
  if (type === "slow") return "WARNING";
  return "INFO";
};

export default function AlertsPage() {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);

  // -------------------------------
  // FETCH ALERTS
  // -------------------------------
  const fetchAlerts = () => {
    setLoading(true);
    fetch("http://localhost:8080/api/v1/alerts")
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
    fetch(`http://localhost:8080/api/v1/alerts/ack/${id}`, {
      method: "POST",
    }).then(() => fetchAlerts());
  };

  useEffect(() => {
    fetchAlerts();
  }, []);

  if (loading) return <p className="p-4">Loading alerts...</p>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">System Alerts</h2>

      {alerts.length === 0 ? (
        <p className="text-gray-500">No alerts found 🎉</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-300">
            <thead className="bg-gray-100">
              <tr>
                <th className="border p-2">Service</th>
                <th className="border p-2">Endpoint</th>
                <th className="border p-2">Type</th>
                <th className="border p-2">Severity</th>
                <th className="border p-2">Message</th>
                <th className="border p-2">Occurrences</th>
                <th className="border p-2">First Seen</th>
                <th className="border p-2">Last Seen</th>
                <th className="border p-2">Status</th>
                <th className="border p-2">Action</th>
              </tr>
            </thead>

            <tbody>
              {alerts.map((alert) => {
                const severity = getSeverity(alert.type);

                return (
                  <tr
                    key={alert.id}
                    className={
                      alert.type === "error"
                        ? "bg-red-50"
                        : alert.type === "slow"
                        ? "bg-yellow-50"
                        : ""
                    }
                  >
                    <td className="border p-2">{alert.serviceName}</td>
                    <td className="border p-2">{alert.endpoint}</td>

                    <td className="border p-2 font-semibold">
                      {alert.type.toUpperCase()}
                    </td>

                    <td
                      className={`border p-2 font-bold ${
                        severity === "CRITICAL"
                          ? "text-red-600"
                          : "text-yellow-600"
                      }`}
                    >
                      {severity}
                    </td>

                    <td className="border p-2">{alert.message}</td>

                    <td className="border p-2 text-center">
                      {alert.occurrences}
                    </td>

                    <td className="border p-2">
                      {alert.firstSeen
                        ? new Date(alert.firstSeen).toLocaleString()
                        : "-"}
                    </td>

                    <td className="border p-2">
                      {alert.lastSeen
                        ? new Date(alert.lastSeen).toLocaleString()
                        : "-"}
                    </td>

                    <td className="border p-2 font-semibold">
                      {alert.acknowledged ? (
                        <span className="text-green-600">ACKED</span>
                      ) : (
                        <span className="text-red-600">OPEN</span>
                      )}
                    </td>

                    <td className="border p-2 text-center">
                      {!alert.acknowledged && (
                        <button
                          onClick={() => acknowledgeAlert(alert.id)}
                          className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                        >
                          Acknowledge
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
