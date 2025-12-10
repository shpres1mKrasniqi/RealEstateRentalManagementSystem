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

  
          <Route path="/" element={<Login />} />
          <Route path="/register-owner" element={<RegisterOwner />} />
          <Route path="/register-client" element={<RegisterClient />} />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />



          <Route
            path="/ClientDashboard"
            element={
              <ProtectedRoute>
                <ClientDashboard />
              </ProtectedRoute>
            }
          >
    
            <Route path="properties" element={<ClientProperties />} />
            <Route path="my-applications" element={<MyApplications />} />
            <Route path="ClientContracts" element={<ClientContracts />} />
            <Route path="payments" element={<ClientPayments />} />
          </Route>


          <Route
            path="/property/:id"
            element={
              <ProtectedRoute>
                <PropertyRatingSystemWrapper />
              </ProtectedRoute>
            }
          />


          <Route
            path="/CreateContract"
            element={
              <ProtectedRoute>
                <CreateContract />
              </ProtectedRoute>
            }
          />

          <Route
            path="/ContractView"
            element={
              <ProtectedRoute>
                <ContractView />
              </ProtectedRoute>
            }
          />

   
          <Route
            path="/owner-applications"
            element={
              <ProtectedRoute>
                <OwnerApplications />
              </ProtectedRoute>
            }
          />

          <Route
            path="/owner-payments"
            element={
              <ProtectedRoute>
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
