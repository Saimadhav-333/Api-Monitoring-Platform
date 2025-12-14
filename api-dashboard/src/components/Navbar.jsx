import { Link, useLocation, useNavigate } from "react-router-dom";
import { Activity, LogOut, User } from "lucide-react";

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  
  const isActive = (path) => location.pathname === path;
  
  const navLinks = [
    { path: "/dashboard", label: "Dashboard" },
    { path: "/alerts", label: "Alerts" },
    { path: "/metrics", label: "Metrics" },
    { path: "/logs", label: "Logs" }
  ];

  const handleLogout = () => {
    // Clear authentication data
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    
    // Redirect to login page
    navigate("/login");
  };

  // Get user role for display
  const userRole = localStorage.getItem("role") || "User";

  return (
    <nav className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo/Brand */}
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Activity className="w-6 h-6" />
            </div>
            <span className="text-xl font-bold tracking-tight">
              System Monitor
            </span>
          </div>

          {/* Navigation Links */}
          <div className="flex items-center gap-4">
            <div className="flex gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`
                    px-4 py-2 rounded-lg font-medium transition-all duration-200
                    ${
                      isActive(link.path)
                        ? "bg-blue-600 text-white shadow-md"
                        : "text-gray-300 hover:bg-gray-700 hover:text-white"
                    }
                  `}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* User Info & Logout */}
            <div className="flex items-center gap-3 pl-4 border-l border-gray-700">
              <div className="flex items-center gap-2 text-gray-300">
                <User className="w-4 h-4" />
                <span className="text-sm font-medium capitalize">{userRole}</span>
              </div>
              
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg font-medium transition-all duration-200 shadow-md"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}