const BASE = "http://localhost:8080/api/v1/alerts";

export const getAlerts = () =>
  fetch(BASE).then(r => r.json());

export const acknowledgeAlert = (id) =>
  fetch(`${BASE}/ack/${id}`, { method: "POST" });
