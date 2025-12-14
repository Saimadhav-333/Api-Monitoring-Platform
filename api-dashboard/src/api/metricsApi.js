import { auth } from "../auth/auth";

const BASE_URL = "http://localhost:8080/api/v1";

const getHeaders = () => {
  const token = auth.getToken();
  return {
    "Content-Type": "application/json",
    ...(token && { "Authorization": `Bearer ${token}` })
  };
};

export const getOverviewMetrics = async () => {
  try {
    const response = await fetch(`${BASE_URL}/metrics/overview`, {
      headers: getHeaders()
    });
    if (!response.ok) throw new Error("Failed to fetch metrics");
    return await response.json();
  } catch (error) {
    console.error("Error fetching overview metrics:", error);
    return null;
  }
};

export const getTrends = async (fromDate, toDate) => {
  try {
    let url = `${BASE_URL}/metrics/trends`;
    if (fromDate && toDate) {
      url += `?from=${fromDate}&to=${toDate}`;
    }
    const response = await fetch(url);
    if (!response.ok) throw new Error("Failed to fetch trends");
    return await response.json();
  } catch (error) {
    console.error("Error fetching trends:", error);
    return [];
  }
};