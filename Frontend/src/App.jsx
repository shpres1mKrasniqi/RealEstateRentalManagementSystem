import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Suspense, lazy } from "react";

const Login = lazy(() => import("./pages/Login"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const ClientDashboard = lazy(() => import("./pages/ClientDashboard"));
const RegisterOwner = lazy(() => import("./pages/RegisterOwner"));
const RegisterClient = lazy(() => import("./pages/RegisterClient"));
const ClientProperties = lazy(() => import("./pages/ClientProperties"));
const MyApplications = lazy(() => import("./pages/MyApplications"));
const OwnerApplications = lazy(() => import("./pages/OwnerApplications"));
const ContractView = lazy(() => import("./pages/ContractView"));
const ClientContracts = lazy(() => import("./pages/ClientContracts"));
const CreateContract = lazy(() => import("./pages/CreateContract"));
const PropertyRatingSystem = lazy(() => import("./pages/PropertyRatingSystem"));
const OwnerPayments = lazy(() => import("./pages/OwnerPayments"));
const ClientPayments = lazy(() => import("./pages/ClientPayments"));

import { useParams } from "react-router-dom";

const PropertyRatingSystemWrapper = () => {
  const { id } = useParams();
  const propertyId = parseInt(id, 10);
  return <PropertyRatingSystem propertyId={propertyId} />;
};

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div className="text-center mt-10">Loading...</div>}>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />

          <Route path="/ClientDashboard" element={<ClientDashboard />}>

            <Route path="properties" element={<ClientProperties />} />
            <Route path="my-applications" element={<MyApplications />} />
            <Route path="ClientContracts" element={<ClientContracts />} />
            <Route path="payments" element={<ClientPayments />} />
          </Route>

          <Route path="/register-owner" element={<RegisterOwner />} />
          <Route path="/register-client" element={<RegisterClient />} />

          <Route path="/property/:id" element={<PropertyRatingSystemWrapper />} />

          <Route path="/CreateContract" element={<CreateContract />} />
          <Route path="/ContractView" element={<ContractView />} />
          <Route path="/owner-applications" element={<OwnerApplications />} />
          <Route path="/owner-payments" element={<OwnerPayments />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
