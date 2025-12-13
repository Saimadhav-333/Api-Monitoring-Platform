const BASE = "http://localhost:8080/api/v1/logs";

export const getAllLogs = () =>
  fetch(BASE).then(r => r.json());

export const searchLogs = (params) => {
  const query = new URLSearchParams(params).toString();
  return fetch(`${BASE}/search?${query}`).then(r => r.json());
};

export const getLogTrends = (from, to) => {
  let url = `${BASE}/trends`;
  if (from && to) url += `?from=${from}&to=${to}`;
  return fetch(url).then(r => r.json());
};
