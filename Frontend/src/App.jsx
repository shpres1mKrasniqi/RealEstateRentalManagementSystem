import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Suspense, lazy } from "react";
import ProtectedRoute from "./components/ProtectedRoutes";

const Login = lazy(() => import("./pages/Login"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const ClientDashboard = lazy(() => import("./pages/ClientDashboard"));
const RegisterOwner = lazy(() => import("./pages/RegisterOwner"));
const RegisterClient = lazy(() => import("./pages/RegisterClient"));
const ClientProperties = lazy(() => import("./pages/ClientProperties"));
const MyApplications = lazy(() => import("./pages/MyApplications"));
const ClientContracts = lazy(() => import("./pages/ClientContracts"));
const OwnerApplications = lazy(() => import("./pages/OwnerApplications"));
const ContractView = lazy(() => import("./pages/ContractView"));
const CreateContract = lazy(() => import("./pages/CreateContract"));
const PropertyRatingSystem = lazy(() => import("./pages/PropertyRatingSystem"));
const OwnerPayments = lazy(() => import("./pages/OwnerPayments"));
const ClientPayments = lazy(() => import("./pages/ClientPayments"));

import { useParams } from "react-router-dom";

const PropertyRatingSystemWrapper = () => {
  const { id } = useParams();
  return <PropertyRatingSystem propertyId={parseInt(id)} />;
};

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div className="text-center mt-10">Loading...</div>}>

        <Routes>

          {/* Public Routes */}
          <Route path="/" element={<Login />} />
          <Route path="/register-owner" element={<RegisterOwner />} />
          <Route path="/register-client" element={<RegisterClient />} />

          {/* Owner/Admin Dashboard */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute allowedRoles={["Owner", "Admin"]}>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          {/* Client Dashboard and nested routes */}
          <Route
            path="/ClientDashboard"
            element={
              <ProtectedRoute allowedRoles={["Client"]}>
                <ClientDashboard />
              </ProtectedRoute>
            }
          >
            <Route path="properties" element={<ClientProperties />} />
            <Route path="my-applications" element={<MyApplications />} />
            <Route path="ClientContracts" element={<ClientContracts />} />
            <Route path="payments" element={<ClientPayments />} />
          </Route>

          {/* Property Rating - accessible by all authenticated users */}
          <Route
            path="/property/:id"
            element={
              <ProtectedRoute allowedRoles={["Client", "Owner", "Admin"]}>
                <PropertyRatingSystemWrapper />
              </ProtectedRoute>
            }
          />

          {/* Owner-only routes */}
          <Route
            path="/CreateContract"
            element={
              <ProtectedRoute allowedRoles={["Owner", "Admin"]}>
                <CreateContract />
              </ProtectedRoute>
            }
          />

          <Route
            path="/ContractView"
            element={
              <ProtectedRoute allowedRoles={["Owner", "Admin"]}>
                <ContractView />
              </ProtectedRoute>
            }
          />

          <Route
            path="/owner-applications"
            element={
              <ProtectedRoute allowedRoles={["Owner", "Admin"]}>
                <OwnerApplications />
              </ProtectedRoute>
            }
          />

          <Route
            path="/owner-payments"
            element={
              <ProtectedRoute allowedRoles={["Owner", "Admin"]}>
                <OwnerPayments />
              </ProtectedRoute>
            }
          />

        </Routes>

      </Suspense>
    </BrowserRouter>
  );
}

export default App;

