import React from 'react';
// Router configuration
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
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
import Customization from './pages/Customization';
import Billing from './pages/Billing';
import AdminDashboard from './pages/admin/Dashboard';
import AdminAddMerchant from './pages/admin/MerchantsAdd';
import NotFound from './pages/NotFound';

import Sidebar from './components/Sidebar';
import { MobileNav } from './components/MobileNav';
import { Toaster } from 'sonner';
import { AuthProvider, useAuth } from './contexts/AuthContext';

// Protected Route component
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { session, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!session) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
};

const AdminRoute = ({ children }: { children: React.ReactNode }) => {
  const { session, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!session || session.user.email !== 'patelsirjanlf@gmail.com') {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
};

const Layout = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  // Routes that should NOT have the sidebar
  const noSidebarRoutes = ['/', '/login', '/signup', '/staff-access', '/onboarding'];
  // Check if it's a customer route
  const isCustomerRoute = location.pathname.startsWith('/c/');
  // Check if it's an admin route
  const isAdminRoute = location.pathname.startsWith('/admin');

  const showSidebar = !noSidebarRoutes.includes(location.pathname) && !isCustomerRoute && !isAdminRoute;

  return (
    <div className="flex flex-col md:flex-row h-screen overflow-hidden text-dark font-body bg-surface-light">
      <Toaster
        position="top-center"
        richColors
        closeButton
        toastOptions={{
          style: {
            border: '3px solid #000',
            borderRadius: '16px',
            boxShadow: '4px 4px 0px 0px #000',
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

      {showSidebar && (
        <>
          {/* Desktop Sidebar */}
          <div className="hidden md:block h-full">
            <Sidebar />
          </div>

          {/* Mobile Navigation */}
          <MobileNav />
        </>
      )}

      <main
        className={`flex-1 overflow-auto transition-all duration-300 ${showSidebar ? 'pt-16 md:pt-0 pb-20 md:pb-0' : ''
          }`}
      >
        {children}
      </main>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/onboarding" element={
            <ProtectedRoute>
              <Layout>
                <Onboarding />
              </Layout>
            </ProtectedRoute>
          } />
          <Route path="/c/:slug" element={<CustomerCard />} />
          <Route path="/404" element={<NotFound />} />
          <Route path="*" element={<NotFound />} />
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <Layout>
                <Dashboard />
              </Layout>
            </ProtectedRoute>
          } />
          <Route path="/rewards" element={
            <ProtectedRoute>
              <Layout>
                <RewardConfig />
              </Layout>
            </ProtectedRoute>
          } />
          <Route path="/staff-access" element={
            <ProtectedRoute>
              <Layout>
                <StaffAccess />
              </Layout>
            </ProtectedRoute>
          } />
          <Route path="/staff-pin" element={
            <ProtectedRoute>
              <Layout>
                <StaffPinManage />
              </Layout>
            </ProtectedRoute>
          } />
          <Route path="/qr" element={
            <ProtectedRoute>
              <Layout>
                <QrDownload />
              </Layout>
            </ProtectedRoute>
          } />
          <Route path="/billing" element={
            <ProtectedRoute>
              <Layout>
                <Billing />
              </Layout>
            </ProtectedRoute>
          } />
          <Route path="/customization" element={
            <ProtectedRoute>
              <Layout>
                <Customization />
              </Layout>
            </ProtectedRoute>
          } />

          {/* Admin Routes */}
          <Route path="/admin/dashboard" element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          } />
          <Route path="/admin/merchants/add" element={
            <AdminRoute>
              <AdminAddMerchant />
            </AdminRoute>
          } />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
