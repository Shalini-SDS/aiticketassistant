import { BrowserRouter, Routes, Route, Navigate } from 'react-router';
import LandingPage from './components/LandingPage';
import Login from './components/auth/Login';
import Signup from './components/auth/Signup';
import ForgotPassword from './components/auth/ForgotPassword';
import CustomerDashboard from './components/customer/CustomerDashboard';
import CreateTicket from './components/customer/CreateTicket';
import TicketDetails from './components/customer/TicketDetails';
import AgentDashboard from './components/agent/AgentDashboard';
import IncidentDashboard from './components/agent/IncidentDashboard';
import Analytics from './components/admin/Analytics';
import AdminPanel from './components/admin/AdminPanel';

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/customer/*" element={<CustomerDashboard />} />
          <Route path="/create-ticket" element={<CreateTicket />} />
          <Route path="/ticket/:id" element={<TicketDetails />} />
          <Route path="/agent/*" element={<AgentDashboard />} />
          <Route path="/incidents" element={<IncidentDashboard />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/admin" element={<AdminPanel />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}
