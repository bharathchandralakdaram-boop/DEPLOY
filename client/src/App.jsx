import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ComplaintProvider } from './context/ComplaintContext';

// Components
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { ToastNotification } from './components/Feedback';

// Pages
import { LandingPage } from './pages/LandingPage';
import { StudentDashboard } from './pages/student/StudentDashboard';
import { SubmitComplaint } from './pages/student/SubmitComplaint';
import { MyComplaints } from './pages/student/MyComplaints';
import { ComplaintDetails } from './pages/student/ComplaintDetails';
import { StudentProfile } from './pages/student/StudentProfile';

import { AdminDashboard } from './pages/admin/AdminDashboard';
import { ManageComplaints } from './pages/admin/ManageComplaints';
import { AdminComplaintDetails } from './pages/admin/AdminComplaintDetails';
import { AdminAnalytics } from './pages/admin/AdminAnalytics';

// Main Protected Layout with Sidebar & Header
const AppLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="app-container">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="main-content">
        <Navbar onToggleSidebar={() => setSidebarOpen(prev => !prev)} />
        <main style={{ flex: 1, backgroundColor: '#f8fafc' }}>
          <Outlet />
        </main>
      </div>
      <ToastNotification />
    </div>
  );
};

// Root Redirect Component
const RootRedirect = () => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return <Navigate to={user.role === 'admin' ? '/admin' : '/student'} replace />;
};

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ComplaintProvider>
          <Routes>
            {/* Public Landing & Login */}
            <Route path="/login" element={<LandingPage />} />

            {/* Protected Routes */}
            <Route element={<AppLayout />}>
              <Route path="/" element={<RootRedirect />} />

              {/* Student Experience */}
              <Route path="/student" element={<StudentDashboard />} />
              <Route path="/student/submit" element={<SubmitComplaint />} />
              <Route path="/student/complaints" element={<MyComplaints />} />
              <Route path="/student/complaints/:id" element={<ComplaintDetails />} />
              <Route path="/student/profile" element={<StudentProfile />} />

              {/* Admin Experience */}
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/admin/complaints" element={<ManageComplaints />} />
              <Route path="/admin/complaints/:id" element={<AdminComplaintDetails />} />
              <Route path="/admin/analytics" element={<AdminAnalytics />} />
            </Route>

            {/* Catch-all fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </ComplaintProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
