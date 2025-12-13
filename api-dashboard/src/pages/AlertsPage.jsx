import React, { useEffect, useState } from "react";
import { getAlerts, acknowledgeAlert } from "../api/alertsApi";

export default function AlertsPage() {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    getAlerts().then(setAlerts);
  }, []);

  const ack = async (id) => {
    await acknowledgeAlert(id);
    setAlerts(alerts.filter(a => a.id !== id));
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Alerts</h2>
      {alerts.map(alert => (
        <div key={alert.id} className="bg-red-100 p-4 mb-2 rounded">
          <div>{alert.serviceName} – {alert.endpoint}</div>
          <div>{alert.message}</div>
          <button
            onClick={() => ack(alert.id)}
            className="mt-2 bg-black text-white px-3 py-1 rounded"
          >
            Acknowledge
          </button>
        </div>
      ))}
    </div>
  );
}
