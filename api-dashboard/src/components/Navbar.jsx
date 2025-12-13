import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-gray-900 text-white p-4 flex gap-6">
      <Link to="/" className="hover:text-blue-400">Dashboard</Link>
      <Link to="/alerts" className="hover:text-blue-400">Alerts</Link>
      <Link to="/metrics" className="hover:text-blue-400">Metrics</Link>
      <Link to="/logs" className="hover:text-blue-400">Logs</Link>
    </nav>
  );
}
