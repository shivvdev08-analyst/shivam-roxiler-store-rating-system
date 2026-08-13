import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';

import Navbar from './components/Navbar';
import LoadingSpinner from './components/LoadingSpinner';
import AssistantButton from './components/assistant/AssistantButton';

import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AdminDashboard from './pages/AdminDashboard';
import ManageUsersPage from './pages/ManageUsersPage';
import ManageStoresPage from './pages/ManageStoresPage';
import AddUserPage from './pages/AddUserPage';
import AddStorePage from './pages/AddStorePage';
import UserDetailsPage from './pages/UserDetailsPage';
import UserStoresPage from './pages/UserStoresPage';
import OwnerDashboardPage from './pages/OwnerDashboardPage';
import OwnerRatingsPage from './pages/OwnerRatingsPage';
import ChangePasswordPage from './pages/ChangePasswordPage';

// Protected Route Wrapper with Role Authorization
const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const { isAuthenticated, role, loading } = useAuth();

  if (loading) return <LoadingSpinner label="Authenticating session..." />;

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(role)) {
    if (role === 'ADMIN') return <Navigate to="/admin/dashboard" replace />;
    if (role === 'STORE_OWNER') return <Navigate to="/owner/dashboard" replace />;
    return <Navigate to="/stores" replace />;
  }

  return children;
};

// Root Index Redirector
const HomeRedirect = () => {
  const { isAuthenticated, role, loading } = useAuth();

  if (loading) return <LoadingSpinner label="Redirecting..." />;

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (role === 'ADMIN') return <Navigate to="/admin/dashboard" replace />;
  if (role === 'STORE_OWNER') return <Navigate to="/owner/dashboard" replace />;
  return <Navigate to="/stores" replace />;
};

function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <Router>
          <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
            <Navbar />
            <main className="flex-1">
              <Routes>
                {/* Home Route Redirect */}
                <Route path="/" element={<HomeRedirect />} />

                {/* Public Auth Routes */}
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />

                {/* ADMIN Routes */}
                <Route
                  path="/admin/dashboard"
                  element={
                    <ProtectedRoute allowedRoles={['ADMIN']}>
                      <AdminDashboard />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/users"
                  element={
                    <ProtectedRoute allowedRoles={['ADMIN']}>
                      <ManageUsersPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/add-user"
                  element={
                    <ProtectedRoute allowedRoles={['ADMIN']}>
                      <AddUserPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/users/:id"
                  element={
                    <ProtectedRoute allowedRoles={['ADMIN']}>
                      <UserDetailsPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/stores"
                  element={
                    <ProtectedRoute allowedRoles={['ADMIN']}>
                      <ManageStoresPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/add-store"
                  element={
                    <ProtectedRoute allowedRoles={['ADMIN']}>
                      <AddStorePage />
                    </ProtectedRoute>
                  }
                />

                {/* NORMAL USER Routes */}
                <Route
                  path="/stores"
                  element={
                    <ProtectedRoute allowedRoles={['USER', 'ADMIN']}>
                      <UserStoresPage />
                    </ProtectedRoute>
                  }
                />

                {/* STORE OWNER Routes */}
                <Route
                  path="/owner/dashboard"
                  element={
                    <ProtectedRoute allowedRoles={['STORE_OWNER']}>
                      <OwnerDashboardPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/owner/ratings"
                  element={
                    <ProtectedRoute allowedRoles={['STORE_OWNER']}>
                      <OwnerRatingsPage />
                    </ProtectedRoute>
                  }
                />

                {/* Common Authenticated Routes */}
                <Route
                  path="/change-password"
                  element={
                    <ProtectedRoute allowedRoles={['ADMIN', 'USER', 'STORE_OWNER']}>
                      <ChangePasswordPage />
                    </ProtectedRoute>
                  }
                />

                {/* Fallback 404 Route */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
            
            {/* Global Assistant Chat Floating Component */}
            <AssistantButton />

            <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 text-xs text-center py-4">
              Roxiler Store Rating System &copy; 2026. Designed for Campus Coding Challenge.
            </footer>
          </div>
        </Router>
      </ToastProvider>
    </AuthProvider>
  );
}

export default App;
