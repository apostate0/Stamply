import React from 'react';
// Router configuration
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import RewardConfig from './pages/RewardConfig';
import StaffAccess from './pages/StaffAccess';
import QrDownload from './pages/QrDownload';
import StaffPinManage from './pages/StaffPinManage';
import Onboarding from './pages/Onboarding';
import CustomerCard from './pages/customer/Card';
import Billing from './pages/Billing';
import Sidebar from './components/Sidebar';
import { Toaster } from 'sonner';

const Layout = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  // Routes that should NOT have the sidebar
  const noSidebarRoutes = ['/', '/login', '/signup', '/staff-access', '/onboarding'];
  // Check if it's a customer route
  const isCustomerRoute = location.pathname.startsWith('/c/');

  const showSidebar = !noSidebarRoutes.includes(location.pathname) && !isCustomerRoute;

  return (
    <div className="flex h-screen overflow-hidden text-dark font-body">
      <Toaster
        position="top-center"
        richColors
        closeButton
        toastOptions={{
          style: {
            border: '3px solid #000',
            borderRadius: '16px', // rounded-2xl
            boxShadow: '4px 4px 0px 0px #000', // shadow-cartoon
            fontFamily: 'Outfit, sans-serif',
            fontWeight: 700,
          },
          classNames: {
            toast: 'bg-white text-dark',
            title: 'text-lg font-black font-display',
            description: 'text-sm font-bold text-gray-500',
            actionButton: 'bg-primary border-2 border-dark shadow-[2px_2px_0px_0px_#000]',
            cancelButton: 'bg-white border-2 border-dark text-dark',
          }
        }}
      />
      {showSidebar && <Sidebar />}
      <main className={`flex-1 overflow-auto ${showSidebar ? 'bg-surface/50' : ''}`}>
        {children}
      </main>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/c/:slug" element={<CustomerCard />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/rewards" element={<RewardConfig />} />
          <Route path="/staff-access" element={<StaffAccess />} />
          <Route path="/staff-pin" element={<StaffPinManage />} />
          <Route path="/qr" element={<QrDownload />} />
          <Route path="/billing" element={<Billing />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;
