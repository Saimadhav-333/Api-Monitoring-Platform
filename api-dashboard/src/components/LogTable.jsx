export default function LogTable({ logs }) {
  return (
    <table className="w-full border">
      <thead>
        <tr>
          <th>Service</th>
          <th>Endpoint</th>
          <th>Status</th>
          <th>Latency</th>
          <th>Time</th>
        </tr>
      </thead>
      <tbody>
        {logs.map(log => (
          <tr key={log.id}>
            <td>{log.serviceName}</td>
            <td>{log.endpoint}</td>
            <td>{log.statusCode}</td>
            <td>{log.latencyMs} ms</td>
            <td>{new Date(log.timestamp).toLocaleString()}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
