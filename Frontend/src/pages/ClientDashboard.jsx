import React from "react";
import { Link, Outlet } from "react-router-dom";

const handleLogout = async () => {
  try {
    await fetch("https://localhost:7145/api/auth/logout", {
      method: "POST",
      credentials: "include",
    });
    window.location.href = "/";
  } catch (error) {
    console.error("Logout error:", error);
  }
};

const ClientDashboard = () => {
  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-72 bg-gradient-to-b from-gray-900 to-gray-800 text-white shadow-xl">
        <div className="sticky top-0 p-6">
          {/* Logo/Header */}
          <div className="mb-10">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Client Dashboard
            </h2>
            <p className="text-gray-400 text-sm mt-1">
              Manage your properties & applications
            </p>
          </div>

          {/* Navigation */}
          <nav className="space-y-2">
            <Link
              to="/dashboard"
              className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/10 transition-all duration-200 group"
            >
              <div className="w-2 h-2 bg-blue-400 rounded-full group-hover:scale-125 transition-transform"></div>
              <span className="font-medium">Dashboard Home</span>
            </Link>

            <Link
              to="properties"
              data-cy="browse-properties"
              className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/10 transition-all duration-200 group"
            >
              <div className="w-2 h-2 bg-emerald-400 rounded-full group-hover:scale-125 transition-transform"></div>
              <span className="font-medium">Browse Properties</span>
            </Link>

            <Link
              to="my-applications"
              className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/10 transition-all duration-200 group"
            >
              <div className="w-2 h-2 bg-amber-400 rounded-full group-hover:scale-125 transition-transform"></div>
              <span className="font-medium">My Applications</span>
            </Link>

            <Link
              data-cy="kontratat-klienti"
              to="ClientContracts"
              className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/10 transition-all duration-200 group"
            >
              <div className="w-2 h-2 bg-purple-400 rounded-full group-hover:scale-125 transition-transform"></div>
              <span className="font-medium">My Contracts</span>
            </Link>

            <Link
              to="payments"
              className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/10 transition-all duration-200 group"
            >
              <div className="w-2 h-2 bg-green-400 rounded-full group-hover:scale-125 transition-transform"></div>
              <span className="font-medium">Payments</span>
            </Link>

            <div className="pt-8 mt-8 border-t border-gray-700">
              <p className="text-gray-400 text-sm font-semibold px-4 mb-3">
                Account Options
              </p>

              <Link
                to="/register-owner"
                className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/10 transition-all duration-200 group"
              >
                <div className="w-2 h-2 bg-indigo-400 rounded-full group-hover:scale-125 transition-transform"></div>
                <span className="font-medium">Register as Owner</span>
              </Link>

              <Link
                to="/register-client"
                className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/10 transition-all duration-200 group"
              >
                <div className="w-2 h-2 bg-cyan-400 rounded-full group-hover:scale-125 transition-transform"></div>
                <span className="font-medium">Register as Client</span>
              </Link>
            </div>
          </nav>

          {/* Logout Button */}
          <div className="absolute bottom-6 left-6 right-6">
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-medium px-4 py-3 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                />
              </svg>
              Logout
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg p-6 min-h-[calc(100vh-3rem)]">
            <Outlet />
          </div>
        </div>
      </main>
    </div>
  );
};

export default ClientDashboard;
