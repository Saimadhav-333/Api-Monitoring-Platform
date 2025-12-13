export default function MetricCards({ metrics }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <Card title="Total Logs" value={metrics.totalLogs} />
      <Card title="Avg Latency" value={`${metrics.avgLatency} ms`} />
      <Card title="Slow Requests" value={metrics.slowRequests} />
      <Card title="Error Requests" value={metrics.errorRequests} />
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div className="bg-gray-100 p-4 rounded shadow">
      <div className="text-gray-600">{title}</div>
      <div className="text-xl font-bold">{value}</div>
    </div>
  );
}
