import React, { useState, useEffect } from 'react';
import AddPropertyModal from '../components/AddPropertyModal';
import { authFetch } from '../api/authFetch';
import { createProperty } from '../api/propertyApi';
import OwnerApplications from './OwnerApplications';
import ClientContracts from './ClientContracts';
import OwnerPayments from './OwnerPayments';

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

const Sidebar = ({ isOpen, toggleSidebar, activeItem, setActiveItem }) => {
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      <div className={`
        fixed lg:static inset-y-0 left-0 z-30
        w-64 bg-gradient-to-b from-blue-800 to-purple-900
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0
        flex flex-col
      `}>
        <div className="flex items-center justify-between p-6 border-b border-blue-700">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
              <span className="text-blue-600 font-bold text-lg">A</span>
            </div>
            <h1 className="text-white text-xl font-bold">AdminPanel</h1>
          </div>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2">
          <NavItem icon="📊" text="Dashboard" active={activeItem === 'Dashboard'} onClick={() => setActiveItem('Dashboard')} />
          <NavItem icon="📈" text="AddProperty" active={activeItem === 'AddProperty'} onClick={() => setActiveItem('AddProperty')} />
          <NavItem icon="📋" text="Applications" active={activeItem === 'Applications'} onClick={() => setActiveItem('Applications')} />
          {/* <NavItem icon="⚙️" text="Settings" active={activeItem === 'Settings'} onClick={() => setActiveItem('Settings')} /> */}
          {/* <NavItem icon="📋" text="Aplikimet e mija" active={activeItem === 'Aplikimet e mija'} onClick={() => setActiveItem('Aplikimet e mija')} /> */}
          <NavItem icon="📋" text="Kontratat e Klientit" active={activeItem === 'Kontratat e Klientit'} onClick={() => setActiveItem('Kontratat e Klientit')} />
          <NavItem icon="💸" text="Payments" active={activeItem === 'Payments'} onClick={() => setActiveItem('Payments')} />
            <button
  onClick={handleLogout}
  className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
>
  Logout
</button>

        </nav>

        <div className="p-4 border-t border-blue-700">
          <div className="flex items-center space-x-3">
            <img
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face"
              alt="Profile"
              className="w-10 h-10 rounded-full"
            />
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-medium truncate">John Doe</p>
              <p className="text-blue-200 text-xs truncate">admin@example.com</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

const NavItem = ({ icon, text, active = false, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`
        w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200
        ${active
          ? 'bg-blue-700 text-white shadow-lg'
          : 'text-blue-100 hover:bg-blue-700 hover:text-white'
        }
      `}
    >
      <span className="text-lg">{icon}</span>
      <span className="font-medium">{text}</span>
    </button>
  );
};

const Header = ({ toggleSidebar }) => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center space-x-4">
          <button
            onClick={toggleSidebar}
            className="lg:hidden p-2 rounded-md text-gray-600 hover:bg-gray-100"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <div className="relative">
            <input
              type="text"
              placeholder="Search..."
              className="w-64 pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <svg className="w-5 h-5 text-gray-400 absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <button className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-lg">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5v-5zM4 6h16M4 12h16M4 18h7" />
            </svg>
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          <div className="relative">
            <button className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-100">
              <img
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face"
                alt="Profile"
                className="w-8 h-8 rounded-full"
              />
              <span className="text-sm font-medium text-gray-700">John</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

const StatCard = ({ title, value, change, icon, color }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
          <p className={`text-sm mt-1 ${change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {change >= 0 ? '↑' : '↓'} {Math.abs(change)}% nga muaji i kaluar
          </p>
        </div>
        <div className={`p-3 rounded-lg ${color}`}>
          <span className="text-2xl">{icon}</span>
        </div>
      </div>
    </div>
  );
};

const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeItem, setActiveItem] = useState('Dashboard');
  const [isAddPropertyOpen, setIsAddPropertyOpen] = useState(false);
  const [properties, setProperties] = useState([]);
  const [applications, setApplications] = useState([]);
  const [acceptedApps, setAcceptedApps] = useState([]);
  const [contracts, setContracts]= useState([]);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  const fetchProperties = async () => {
    try {

      const res = await authFetch(`/property/my-properties`);
      if (!res.ok) throw new Error('Failed to fetch properties');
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
      if (!res.ok) throw new Error('Failed to fetch Applications');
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
      if (!res.ok) throw new Error('Failed to fetch Accepted Applications');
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
      if (!res.ok) throw new Error('Failed to fetch Contracts');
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
    try {
      const res = await createProperty(propertyData);
      setProperties([...properties, res]);
      setIsAddPropertyOpen(false);
      setActiveItem('Dashboard');
    } catch (err) {
      console.error('Error creating property:', err);
      alert(err.message);
    }
  };

  useEffect(() => {
    if (activeItem === 'AddProperty') {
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
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header toggleSidebar={toggleSidebar} />

        <main className="flex-1 overflow-y-auto p-6">
          {activeItem === 'Dashboard' && (
            <>
              <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900">Mirë se vini, John! 👋</h1>
                <p className="text-gray-600 mt-1">Këtu është përmbledhja e performancës suaj për sot</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard
                  title="Total Properties"
                  value={properties.length}
                  change={12.5}
                  icon="🏠"
                  color="bg-blue-100 text-blue-600"
                />
                <StatCard
                  title="Applications"
                  value={applications.length}
                  change={8.2}
                  icon="💰"
                  color="bg-green-100 text-green-600"
                />
                <StatCard
                  title="Accepted Applications"
                  value={acceptedApps.length}
                  change={-2.1}
                  icon="📦"
                  color="bg-purple-100 text-purple-600"
                />
                <StatCard
                  title="Total Reviews"
                  value={contracts.length}
                  change={3.7}
                  icon="📈"
                  color="bg-orange-100 text-orange-600"
                />
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-semibold text-gray-900">My Properties</h2>
                  <button
                    onClick={() => setIsAddPropertyOpen(true)}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Add Property
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Address</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {properties.map((property) => (
                        <tr key={property.id}>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{property.title}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{property.address}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${property.price}</td>
                          <td className="px-6 py-4 text-sm text-gray-500 truncate max-w-xs">{property.description}</td>
                        </tr>
                      ))}
                      {properties.length === 0 && (
                        <tr>
                          <td colSpan="4" className="px-6 py-4 text-center text-sm text-gray-500">No properties found. Add one to get started!</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">Aktiviteti i Fundit</h2>
                  <div className="space-y-4">
                    {[
                      { user: 'Alice Johnson', action: 'porosit një produkt', time: '2 min më parë' },
                      { user: 'Bob Smith', action: 'u regjistrua', time: '1 orë më parë' },
                      { user: 'Carol Davis', action: 'përditësoi profilin', time: '3 orë më parë' },
                      { user: 'David Wilson', action: 'kryeu blerje', time: '5 orë më parë' },
                    ].map((activity, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                          <span className="text-blue-600 text-sm font-medium">
                            {activity.user.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <div className="flex-1">
                          <p className="text-sm text-gray-900">
                            <span className="font-medium">{activity.user}</span> {activity.action}
                          </p>
                          <p className="text-xs text-gray-500">{activity.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">Statistikat e Shpejta</h2>
                  <div className="space-y-4">
                    {[
                      { label: 'Shfrytëzimi i CPU', value: '65%', color: 'bg-blue-500' },
                      { label: 'Përdorimi i Memory', value: '48%', color: 'bg-green-500' },
                      { label: 'Storage Used', value: '72%', color: 'bg-purple-500' },
                      { label: 'Network', value: '34%', color: 'bg-orange-500' },
                    ].map((stat, index) => (
                      <div key={index}>
                        <div className="flex justify-between text-sm text-gray-600 mb-1">
                          <span>{stat.label}</span>
                          <span>{stat.value}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full ${stat.color}`}
                            style={{ width: stat.value }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {activeItem === 'Applications' && <OwnerApplications />}
          {activeItem === 'Kontratat e Klientit' && <ClientContracts />}
          {activeItem === 'Payments' && <OwnerPayments />}
        </main>
      </div>

      <AddPropertyModal
        isOpen={isAddPropertyOpen}
        onClose={() => {
          setIsAddPropertyOpen(false);
          if (activeItem === 'AddProperty') setActiveItem('Dashboard');
        }}
        onAdd={handleAddPropertySubmit}
      />
    </div>
  );
};

export default Dashboard;