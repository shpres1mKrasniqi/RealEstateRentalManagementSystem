import React from "react";
import { Link, Outlet } from "react-router-dom";


const handleLogout = async () => {
  try {
    await fetch("https://localhost:7145/api/auth/logout", {
      method: "POST",
      credentials: "include" 
    });


    
    window.location.href = "/";

  } catch (error) {
    console.error("Logout error:", error);
  }
};


const ClientDashboard = () => {
  return (
    <div className="flex min-h-screen">

      <aside className="w-64 bg-gray-800 text-white p-5">
        <h2 className="text-xl font-bold mb-6">Client Dashboard</h2>
        <nav className="flex flex-col space-y-3">
          <Link
            to="/dashboard"
            className="hover:bg-gray-700 px-3 py-2 rounded"
          >
            Dashboard Home
          </Link>
          <Link
            to="properties"
            className="hover:bg-gray-700 px-3 py-2 rounded"
          >
            Browse Properties
          </Link>
          <Link
            to="my-applications"
            className="hover:bg-gray-700 px-3 py-2 rounded"
          >
            My Applications
          </Link>
          <Link
            to="ClientContracts"
            className="hover:bg-gray-700 px-3 py-2 rounded"
          >
            My Contracts
          </Link>
          <Link
            to="payments"
            className="hover:bg-gray-700 px-3 py-2 rounded"
          >
            Payments
          </Link>
          <Link
            to="/register-owner"
            className="hover:bg-gray-700 px-3 py-2 rounded"
          >
            Register as Owner
          </Link>
          <Link
            to="/register-client"
            className="hover:bg-gray-700 px-3 py-2 rounded"
          >
            Register as Client
          </Link>
          <button
  onClick={handleLogout}
  className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
>
  Logout
</button>

        </nav>
      </aside>


      <main className="flex-1 bg-gray-100 p-6">
        <Outlet />
      </main>
    </div>
  );
};

export default ClientDashboard;
