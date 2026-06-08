import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import LandingLogin from './pages/LandingLogin';
import RegisterPage from './pages/RegisterPage';
import SuperAdminDashboard from './pages/SuperAdminDashboard';
import AdminDashboard from './pages/AdminDashboard';
import SevadarDashboard from './pages/SevadarDashboard';
import AppSettings from './pages/AppSettings';
import MonthlyExpenseReport from './pages/MonthlyExpenseReport';
import FeedbackPage from './pages/FeedbackPage';

function ProtectedRoute({ children, allowedRoles }) {
  const { currentUser } = useApp() ?? {};

  if (!currentUser) return <Navigate to="/" replace />;
  if (allowedRoles && !allowedRoles.includes(currentUser.role)) {
    return <Navigate to={`/${currentUser.role}`} replace />;
  }
  return children;
}

function AppContent() {
  const ctx = useApp();
  const loading = ctx?.loading ?? true;

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background gap-4">
        <span className="material-symbols-outlined text-primary text-5xl animate-spin" style={{ animationDuration: '1s' }}>
          autorenew
        </span>
        <p className="text-on-surface-variant text-sm font-medium">Connecting to database…</p>
      </div>
    );
  }

  return (
    <Routes>
      <Route path="/" element={<LandingLogin />} />
      <Route path="/register" element={<RegisterPage />} />
      {/* Legacy redirects so old bookmarks still work */}
      <Route path="/sevadar-register" element={<Navigate to="/register" replace />} />
      <Route path="/admin-register" element={<Navigate to="/register" replace />} />
      
      {/* Protected Dashboards */}
      <Route 
        path="/superadmin" 
        element={
          <ProtectedRoute allowedRoles={['superadmin']}>
            <SuperAdminDashboard />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/admin" 
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminDashboard />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/sevadar" 
        element={
          <ProtectedRoute allowedRoles={['sevadar']}>
            <SevadarDashboard />
          </ProtectedRoute>
        } 
      />

      {/* Shared protected pages */}
      <Route 
        path="/settings" 
        element={
          <ProtectedRoute>
            <AppSettings />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/expenses" 
        element={
          <ProtectedRoute allowedRoles={['admin', 'superadmin']}>
            <MonthlyExpenseReport />
          </ProtectedRoute>
        } 
      />
      
      <Route
        path="/feedback"
        element={
          <ProtectedRoute allowedRoles={['admin', 'sevadar']}>
            <FeedbackPage />
          </ProtectedRoute>
        }
      />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Router>
        <AppContent />
      </Router>
    </AppProvider>
  );
}
