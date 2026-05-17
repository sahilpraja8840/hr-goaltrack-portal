import React, { useState } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Sidebar } from '../components/Sidebar';
import { Navbar } from '../components/Navbar';
import { ProtectedRoute } from '../components/ProtectedRoute';

// Auth Pages
import Login from '../pages/Authentication/Login';
import Signup from '../pages/Authentication/Signup';
import ForgotPassword from '../pages/Authentication/ForgotPassword';

// Employee Pages
import EmployeeDashboard from '../pages/Employee/EmployeeDashboard';
import CreateGoal from '../pages/Employee/CreateGoal';
import MyGoals from '../pages/Employee/MyGoals';
import QuarterlyUpdates from '../pages/Employee/QuarterlyUpdates';
import SharedGoals from '../pages/Employee/SharedGoals';
import Profile from '../pages/Employee/Profile';

// Manager Pages
import ManagerDashboard from '../pages/Manager/ManagerDashboard';
import TeamGoals from '../pages/Manager/TeamGoals';
import Approvals from '../pages/Manager/Approvals';
import Checkins from '../pages/Manager/Checkins';
import Feedback from '../pages/Manager/Feedback';

// Admin Pages
import AdminDashboard from '../pages/Admin/AdminDashboard';
import Users from '../pages/Admin/Users';
import Reports from '../pages/Admin/Reports';
import AuditLogs from '../pages/Admin/AuditLogs';
import UnlockGoals from '../pages/Admin/UnlockGoals';
import Settings from '../pages/Admin/Settings';

import { Role } from '../types';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { role } = useAuth();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const location = useLocation();

  if (!role) return <Navigate to="/login" />;

  return (
    <div className="flex min-h-screen bg-dark-bg text-dark-text bg-mesh overflow-hidden">
      <Sidebar 
        role={role} 
        isCollapsed={isCollapsed} 
        setIsCollapsed={setIsCollapsed} 
        activeView={location.pathname.substring(1)} 
        onViewChange={() => {}} 
      />
      <div className="flex-1 flex flex-col min-w-0 h-screen">
        <Navbar 
          role={role} 
          onNotificationClick={() => {}} 
        />
        <main className="flex-1 p-8 overflow-y-auto relative z-10">
          <div className="max-w-7xl mx-auto w-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

import { useAuth } from '../context/AuthContext';

export const AppRoutes: React.FC = () => {
  const { role, isLoading, user } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="w-12 h-12 border-4 border-blue-600/30 border-t-blue-600 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={!user ? <Login /> : <Navigate to={role === 'admin' ? '/admin' : role === 'manager' ? '/manager' : '/employee'} />} />
      <Route path="/signup" element={!user ? <Signup /> : <Navigate to="/" />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      {/* Employee Routes */}
      <Route element={<ProtectedRoute isAllowed={role === 'employee' || role === 'admin' || role === 'manager'} />}>
        <Route path="/employee" element={<Layout><EmployeeDashboard /></Layout>} />
        <Route path="/emp-dashboard" element={<Navigate to="/employee" replace />} />
        <Route path="/emp-create-goals" element={<Layout><CreateGoal /></Layout>} />
        <Route path="/emp-my-goals" element={<Layout><MyGoals /></Layout>} />
        <Route path="/emp-quarterly" element={<Layout><QuarterlyUpdates /></Layout>} />
        <Route path="/emp-shared-goals" element={<Layout><SharedGoals /></Layout>} />
        <Route path="/emp-profile" element={<Layout><Profile /></Layout>} />
      </Route>

      {/* Manager Routes */}
      <Route element={<ProtectedRoute isAllowed={role === 'manager' || role === 'admin'} />}>
        <Route path="/manager" element={<Layout><ManagerDashboard /></Layout>} />
        <Route path="/mgr-dashboard" element={<Navigate to="/manager" replace />} />
        <Route path="/mgr-team-goals" element={<Layout><TeamGoals /></Layout>} />
        <Route path="/mgr-approvals" element={<Layout><Approvals /></Layout>} />
        <Route path="/mgr-checkins" element={<Layout><Checkins /></Layout>} />
        <Route path="/mgr-feedback" element={<Layout><Feedback /></Layout>} />
      </Route>

      {/* Admin Routes */}
      <Route element={<ProtectedRoute isAllowed={role === 'admin'} />}>
        <Route path="/admin" element={<Layout><AdminDashboard /></Layout>} />
        <Route path="/dashboard" element={<Navigate to="/admin" replace />} />
        <Route path="/users" element={<Layout><Users /></Layout>} />
        <Route path="/reports" element={<Layout><Reports /></Layout>} />
        <Route path="/audit-log" element={<Layout><AuditLogs /></Layout>} />
        <Route path="/unlock-goals" element={<Layout><UnlockGoals /></Layout>} />
        <Route path="/settings" element={<Layout><Settings /></Layout>} />
      </Route>

      {/* Fallback */}
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
};
