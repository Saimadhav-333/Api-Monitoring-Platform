import { useEffect, useState } from "react";

export default function AlertsPage() {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/api/v1/alerts")
      .then(res => res.json())
      .then(data => setAlerts(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Alerts</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {alerts.map((alert, idx) => (
          <div key={idx} className="p-4 border rounded shadow bg-red-100">
            <h2 className="font-semibold">{alert.type.toUpperCase()}</h2>
            <p>{alert.message}</p>
            <p>Occurrences: {alert.occurrences}</p>
            <p>Last Seen: {alert.lastSeen}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
