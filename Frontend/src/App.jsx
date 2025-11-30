import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import RegisterOwner from './pages/RegisterOwner';
import RegisterClient from './pages/RegisterClient';
import ClientProperties from './pages/ClientProperties';
import MyApplications from './pages/MyApplications';
import OwnerApplications from './pages/OwnerApplications';
import ContractView from './pages/ContractView';
import ClientContracts from './pages/ClientContracts';
import CreateContract from './pages/CreateContract';
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
             <Route path="/CreateContract" element={<CreateContract />} />
         <Route path="/ContractView" element={<ContractView />} />
                <Route path="/ClientContracts" element={<ClientContracts />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/register-owner" element={<RegisterOwner />} />
        <Route path="/register-client" element={<RegisterClient />} />
        <Route path="/properties" element={<ClientProperties />} />
        <Route path="/my-applications" element={<MyApplications />} />
        <Route path="/owner-applications" element={<OwnerApplications />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;