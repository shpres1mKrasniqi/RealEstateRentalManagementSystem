import React, { useState, useEffect } from "react";
import AddPropertyModal from "../components/AddPropertyModal";
import { authFetch } from "../api/authFetch";
import { createProperty } from "../api/propertyApi";
import OwnerApplications from "./OwnerApplications";
import ClientContracts from "./ClientContracts";
import OwnerPayments from "./OwnerPayments";
import CreateContract from "./CreateContract";
import { toast } from "react-toastify";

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

const Sidebar = ({
  isOpen,
  toggleSidebar,
  activeItem,
  setActiveItem,
  currentUser,
}) => {
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-20 lg:hidden"
          name="toggle"
          onClick={toggleSidebar}
        />
      )}

      <div
        className={`
        fixed lg:static inset-y-0 left-0 z-30
        w-72 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900
        transform transition-all duration-500 ease-out
        ${isOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0
        flex flex-col shadow-2xl
      `}
      >
        {/* Logo Section */}
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/30">
              <span className="text-white font-bold text-xl">R</span>
            </div>
            <div>
              <h1 className="text-white text-lg font-bold tracking-tight">
                RealEstate
              </h1>
              <p className="text-purple-300 text-xs">Owner Panel</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
          <NavItem
            text="Dashboard"
            active={activeItem === "Dashboard"}
            onClick={() => setActiveItem("Dashboard")}
          />
          <NavItem
            name="add-property"
            dataCy="add-property"
            text="Add Property"
            active={activeItem === "AddProperty"}
            onClick={() => setActiveItem("AddProperty")}
          />
          <NavItem
            text="Applications"
            active={activeItem === "Applications"}
            dataCy="applications"
            onClick={() => setActiveItem("Applications")}
          />
          <NavItem
            text="Kontratat"
            active={activeItem === "Kontratat e Klientit"}
            onClick={() => setActiveItem("Kontratat e Klientit")}
          />
          <NavItem
            dataCy="KrijoKontrate"
            text="Krijo Kontrate"
            active={activeItem === "CreateContract"}
            onClick={() => setActiveItem("CreateContract")}
          />
          <NavItem
            text="Payments"
            active={activeItem === "Payments"}
            onClick={() => setActiveItem("Payments")}
          />

          <div className="pt-4">
            <button
              onClick={handleLogout}
              className="w-full flex items-center px-4 py-3 rounded-xl text-red-300 hover:bg-red-500/20 hover:text-red-200 transition-all duration-300"
            >
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </nav>

        {/* User Profile Section */}
        <div className="p-4 border-t border-white/10 bg-white/5 backdrop-blur-sm">
          <div className="flex items-center space-x-3">
            <div className="w-11 h-11 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 p-0.5">
              <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center">
                <span className="text-white font-bold text-sm">
                  {currentUser?.name
                    ?.split(" ")
                    .map((n) => n[0])
                    .join("") || "U"}
                </span>
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-semibold truncate">
                {currentUser?.name || "Loading..."}
              </p>
              <p className="text-purple-300 text-xs truncate">
                {currentUser?.email || ""}
              </p>
            </div>
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>
    </>
  );
};

function NavItem({ name, dataCy, text, active, onClick }) {
  return (
    <button
      name={name}
      data-cy={dataCy}
      onClick={onClick}
      className={`
        w-full flex items-center gap-3 px-4 py-3 rounded-xl
        text-sm font-medium text-left text-white
        transition-all duration-300
        ${
          active
            ? "bg-white/15 text-white shadow-lg border border-white/10"
            : "text-purple-100 hover:bg-white/10 hover:text-white"
        }
      `}
    >
      <span className="w-2 h-2 rounded-full bg-purple-300"></span>
      <span className="truncate">{text}</span>
    </button>
  );
}

const Header = ({ toggleSidebar, currentUser }) => {
  return (
    <header className="bg-gradient-to-r from-white to-gray-50 shadow-sm border-b border-gray-200/50">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center space-x-4">
          <button
            data-cy="open-sidebar"
            onClick={toggleSidebar}
            className="lg:hidden ..."
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
          <div className="hidden lg:block">
            <h2 className="text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
              Owner Dashboard
            </h2>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <div className="hidden sm:flex items-center space-x-2 bg-gray-100 rounded-full px-4 py-2">
            <span className="text-sm text-gray-500">👋</span>
            <span className="text-sm font-medium text-gray-700">
              Mirë se vini, {currentUser?.name?.split(" ")[0] || "User"}
            </span>
          </div>
          <div className="relative">
            <button className="flex items-center space-x-2 p-1.5 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 hover:shadow-lg hover:shadow-purple-500/30 transition-all duration-300">
              <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                <span className="text-sm font-bold bg-gradient-to-br from-blue-500 to-purple-600 bg-clip-text text-transparent">
                  {currentUser?.name?.charAt(0) || "U"}
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

const StatCard = ({ title, value, gradient }) => {
  const gradients = {
    blue: "from-blue-500 to-blue-600",
    green: "from-emerald-500 to-teal-600",
    purple: "from-purple-500 to-pink-600",
    orange: "from-orange-400 to-rose-500",
  };

  return (
    <div className="group relative bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-500 hover:-translate-y-1 overflow-hidden">
      {/* Background decoration */}
      <div
        className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${gradients[gradient] || gradients.blue} opacity-10 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700`}
      ></div>

      <div className="relative">
        <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">
          {title}
        </p>
        <p
          className={`text-4xl font-bold mt-2 bg-gradient-to-r ${gradients[gradient] || gradients.blue} bg-clip-text text-transparent`}
        >
          {value}
        </p>
      </div>
    </div>
  );
};

const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeItem, setActiveItem] = useState("Dashboard");
  const [isAddPropertyOpen, setIsAddPropertyOpen] = useState(false);
  const [properties, setProperties] = useState([]);
  const [applications, setApplications] = useState([]);
  const [acceptedApps, setAcceptedApps] = useState([]);
  const [contracts, setContracts] = useState([]);
  const [currentUser, setCurrentUser] = useState({ name: "", email: "" });

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  // Fetch current user info
  const fetchCurrentUser = async () => {
    try {
      const res = await authFetch("/auth/me");
      if (!res.ok) throw new Error("Failed to fetch user info");
      const data = await res.json();
      setCurrentUser({ name: data.name, email: data.email });
    } catch (err) {
      console.error("Error fetching user info:", err);
    }
  };

  useEffect(() => {
    fetchCurrentUser();
  }, []);

  const fetchProperties = async () => {
    try {
      const res = await authFetch(`/property/my-properties`);
      if (!res.ok) throw new Error("Failed to fetch properties");
      const data = await res.json();
      setProperties(data);
    } catch (err) {
      console.error("Error fetching properties:", err);
    }
  };
  useEffect(() => {
    fetchProperties();
  }, []);

  const fetchApplications = async () => {
    try {
      const res = await authFetch(`/application/owner`);
      if (!res.ok) throw new Error("Failed to fetch Applications");
      const data = await res.json();
      setApplications(data);
    } catch (err) {
      console.error("Error fetching Applications:", err);
    }
  };
  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchAcceptedApps = async () => {
    try {
      const res = await authFetch(`/contract/owner/accepted-applications`);
      if (!res.ok) throw new Error("Failed to fetch Accepted Applications");
      const data = await res.json();
      setAcceptedApps(data);
    } catch (err) {
      console.error("Error fetching Accepted Applications:", err);
    }
  };
  useEffect(() => {
    fetchAcceptedApps();
  }, []);

  const fetchContr = async () => {
    try {
      const res = await authFetch(`/contract/my-contracts`);
      if (!res.ok) throw new Error("Failed to fetch Contracts");
      const data = await res.json();
      setContracts(data);
    } catch (err) {
      console.error("Error fetching Contracts:", err);
    }
  };
  useEffect(() => {
    fetchContr();
  }, []);

  const handleAddPropertySubmit = async (propertyData) => {
    const titleLen = propertyData.get('title')?.length;
    if (titleLen < 5) {
      toast.error("Titulli duhet të ketë të paktën 5 karaktere.");
      return;
    }

    try {
      const res = await createProperty(propertyData);
      setProperties([...properties, res]);
      setIsAddPropertyOpen(false);
      setActiveItem("Dashboard");
      const titleLen = propertyData.get('title')?.length;
      if (titleLen === 5) {
        toast.success("Prona u krijua me sukses me titull 5-karaktere");
      } else {
        toast.success("Prona u krijua me sukses");
      }
    } catch (err) {
      console.error("Error creating property:", err);
      toast.error(err.message);
    }
  };

  useEffect(() => {
    if (activeItem === "AddProperty") {
      setIsAddPropertyOpen(true);
    }
  }, [activeItem]);

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar
        isOpen={sidebarOpen}
        toggleSidebar={toggleSidebar}
        activeItem={activeItem}
        setActiveItem={setActiveItem}
        currentUser={currentUser}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header toggleSidebar={toggleSidebar} currentUser={currentUser} />

        <main className="flex-1 overflow-y-auto p-6 bg-gradient-to-br from-gray-50 via-white to-gray-100">
          {activeItem === "Dashboard" && (
            <>
              {/* Welcome Section */}
              <div className="mb-8">
                <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 via-gray-700 to-gray-900 bg-clip-text text-transparent">
                  Mirë se vini, {currentUser?.name?.split(" ")[0] || "User"}!
                  <span className="inline-block animate-bounce ml-2">👋</span>
                </h1>
                <p className="text-gray-500 mt-2 text-lg">
                  Këtu është përmbledhja e performancës suaj për sot
                </p>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                <StatCard
                  title="Total Properties"
                  value={properties.length}
                  gradient="blue"
                />
                <StatCard
                  title="Applications"
                  value={applications.length}
                  gradient="green"
                />
                <StatCard
                  title="Accepted"
                  value={acceptedApps.length}
                  gradient="purple"
                />
              </div>

              {/* Properties Table */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-8">
                <div className="flex justify-between items-center p-6 border-b border-gray-100">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">
                      My Properties
                    </h2>
                    <p className="text-sm text-gray-500 mt-1">
                      Manage your listed properties
                    </p>
                  </div>
                  <button
                    onClick={() => setIsAddPropertyOpen(true)}
                    className="px-5 py-2.5 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:shadow-lg hover:shadow-purple-500/30 transition-all duration-300 font-medium"
                  >
                    Add Property
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="min-w-full">
                    <thead className="bg-gray-50/50">
                      <tr>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                          Title
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                          Address
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                          Price
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                          Description
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {properties.map((property) => (
                        <tr
                          key={property.id}
                          className="hover:bg-gray-50/50 transition-colors duration-200"
                        >
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                            {property.title}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                            {property.address}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-green-100 text-green-700">
                              ${property.price}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-500 truncate max-w-xs">
                            {property.description}
                          </td>
                        </tr>
                      ))}
                      {properties.length === 0 && (
                        <tr>
                          <td colSpan="4" className="px-6 py-12 text-center">
                            <div className="text-gray-400">
                              <p className="text-lg font-medium">
                                No properties found
                              </p>
                              <p className="text-sm">
                                Add your first property to get started!
                              </p>
                            </div>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {activeItem === "Applications" && <OwnerApplications />}
          {activeItem === "Kontratat e Klientit" && <ClientContracts />}
          {activeItem === "CreateContract" && <CreateContract />}
          {activeItem === "Payments" && <OwnerPayments />}
        </main>
      </div>

      <AddPropertyModal
        isOpen={isAddPropertyOpen}
        onClose={() => {
          setIsAddPropertyOpen(false);
          if (activeItem === "AddProperty") setActiveItem("Dashboard");
        }}
        onAdd={handleAddPropertySubmit}
      />
    </div>
  );
};

export default Dashboard;
