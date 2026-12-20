import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import './App.css';
import { ContextProvider } from './context';
import Home from './Home';
import { Login } from './Login';
import AllocationTransfer from './pages/AllocationTransfer';
import Assets from './pages/Assets';
import Audit from './pages/Audit';
import Dashboard from './pages/Dashboard';
import Maintenance from './pages/Maintenance';
import Notifications from './pages/Notifications';
import OrganizationSetup from './pages/OrganizationSetup';
import Reports from './pages/Reports';
import ResourceBooking from './pages/ResourceBooking';
import ProtectedRoute from './ProtectedRoute';
import { SignUp } from './SignUp';

function App() {
  return (
    <BrowserRouter>
      <ContextProvider>
        <Routes>
          <Route path="/signin" element={<Login />} />
          <Route path="/login" element={<Navigate to="/signin" replace />} />
          <Route path="/signup" element={<SignUp />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<Home />}>
              <Route index element={<Dashboard />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="organization-setup" element={<OrganizationSetup />} />
              <Route path="assets" element={<Assets />} />
              <Route path="allocation-transfer" element={<AllocationTransfer />} />
              <Route path="resource-booking" element={<ResourceBooking />} />
              <Route path="maintenance" element={<Maintenance />} />
              <Route path="audit" element={<Audit />} />
              <Route path="reports" element={<Reports />} />
              <Route path="notifications" element={<Notifications />} />
            </Route>
          </Route>
        </Routes>
      </ContextProvider>
    </BrowserRouter>
  );
}

export default App;
