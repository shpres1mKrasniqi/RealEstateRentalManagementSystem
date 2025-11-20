import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import RegisterOwner from './pages/RegisterOwner';
import RegisterClient from './pages/RegisterClient';
function App() {
  return (
 
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
<Route path="/dashboard" element={<Dashboard />} />
<Route path="/register-owner" element={<RegisterOwner />} />
<Route path="/register-client" element={<RegisterClient />} />

        </Routes>
      </BrowserRouter>
  );
}

export default App;