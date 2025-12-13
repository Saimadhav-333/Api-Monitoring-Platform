import React, { useEffect, useState } from "react";
import { getOverviewMetrics } from "../api/metricsApi";
import MetricCards from "../components/MetricCards";

export default function DashboardPage() {
  const [metrics, setMetrics] = useState(null);

  useEffect(() => {
    getOverviewMetrics().then(setMetrics);
  }, []);

  if (!metrics) return <p>Loading dashboard...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">System Overview</h1>
      <MetricCards metrics={metrics} />
    </div>
  );
}
