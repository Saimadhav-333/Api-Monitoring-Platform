const BASE = "http://localhost:8080/api/v1";

export const getOverviewMetrics = () =>
  fetch(`${BASE}/metrics/overview`).then(r => r.json());

export const getMetricsTrends = (from, to) => {
  let url = `${BASE}/metrics/trends`;
  if (from && to) url += `?from=${from}&to=${to}`;
  return fetch(url).then(r => r.json());
};
