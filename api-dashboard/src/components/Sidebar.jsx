import React from "react";
import { Link, useLocation } from "react-router-dom";
import { hasAccess } from "../auth/useRole";
import { auth } from "../auth/auth";
import { 
  Activity, 
  BarChart3, 
  FileText, 
  Bell, 
  LogOut, 
  LayoutDashboard 
} from "lucide-react";

export default function Sidebar() {
  const location = useLocation();
  
  const isActive = (path) => location.pathname === path;

  const menuItems = [
    { 
      path: "/", 
      label: "Dashboard", 
      icon: <LayoutDashboard className="w-5 h-5" />,
      access: true 
    },
    { 
      path: "/metrics", 
      label: "Metrics", 
      icon: <BarChart3 className="w-5 h-5" />,
      access: hasAccess("metrics") 
    },
    { 
      path: "/logs", 
      label: "Logs", 
      icon: <FileText className="w-5 h-5" />,
      access: hasAccess("logs") 
    },
    { 
      path: "/alerts", 
      label: "Alerts", 
      icon: <Bell className="w-5 h-5" />,
      access: hasAccess("alerts") 
    }
  ];

  const handleLogout = () => {
    auth.logout();
    window.location.href = "/login";
  };

  return (
    <div className="h-screen w-64 bg-gradient-to-b from-gray-900 to-gray-800 text-white flex flex-col shadow-2xl fixed left-0 top-0">
      
      {/* Logo/Brand Section */}
      <div className="p-6 border-b border-gray-700">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-br from-blue-600 to-indigo-600 p-2.5 rounded-xl shadow-lg">
            <Activity className="w-7 h-7" />
          </div>
          <div>
            <h3 className="text-xl font-bold tracking-tight">Collector</h3>
            <p className="text-xs text-gray-400">System Monitor</p>
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {menuItems.map((item) => 
          item.access ? (
            <Link
              key={item.path}
              to={item.path}
              className={`
                flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all duration-200
                ${
                  isActive(item.path)
                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg"
                    : "text-gray-300 hover:bg-gray-700 hover:text-white"
                }
              `}
            >
              {item.icon}
              <span>{item.label}</span>
            </Link>
          ) : null
        )}
      </nav>

      {/* User Info & Logout Section */}
      <div className="p-4 border-t border-gray-700">
        <div className="bg-gray-800 rounded-lg p-3 mb-3">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-full flex items-center justify-center">
              <span className="text-xs font-bold">
                {(localStorage.getItem("role") || "U").charAt(0).toUpperCase()}
              </span>
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-white capitalize">
                {localStorage.getItem("role") || "User"}
              </p>
              <p className="text-xs text-gray-400">Active</p>
            </div>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 rounded-lg font-medium transition-all duration-200 shadow-md"
        >
          <LogOut className="w-5 h-5" />
          Logout
        </button>
      </div>
    </div>
  );
}