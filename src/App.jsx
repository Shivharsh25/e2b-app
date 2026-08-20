import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';
import { Placeholder } from './components/Placeholder';

// Actual Page Imports
import { LandingPage } from './pages/LandingPage';
import { Login } from './pages/auth/Login';
import { Signup } from './pages/auth/Signup';
import { ForgotPassword } from './pages/auth/ForgotPassword';
import { ResetPassword } from './pages/auth/ResetPassword';
import { Dashboard } from './pages/user/Dashboard';
import { ScanDevice } from './pages/user/ScanDevice';
import { Diagnostics } from './pages/user/Diagnostics';
import { TechnicianPortal } from './pages/tech/TechnicianPortal';
import { RepairDecision } from './pages/tech/RepairDecision';
import { Recovery } from './pages/shared/Recovery';
import { ComponentPassport } from './pages/shared/ComponentPassport';
import { Marketplace } from './pages/market/Marketplace';
import { Impact } from './pages/user/Impact';
import { DeviceJourney } from './pages/user/DeviceJourney';

// We will implement these pages fully in subsequent steps
const Settings = () => <Placeholder title="Settings" />;

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        
        {/* Protected Routes (wrapped in AppLayout) */}
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/scan-device" element={<ScanDevice />} />
          <Route path="/diagnostics" element={<Navigate to="/diagnosis/E2B-DEV-837291" replace />} />
          <Route path="/diagnosis/:id" element={<Diagnostics />} />
          <Route path="/recovery/:id" element={<Recovery />} />
          <Route path="/component/:id" element={<ComponentPassport />} />
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/impact" element={<Impact />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/notifications" element={<Placeholder title="Notifications" />} />
          
          {/* Device Journey is listed under /devices for simplicity, or /devices/:id */}
          <Route path="/devices" element={<Navigate to="/devices/E2B-DEV-837291" replace />} />
          <Route path="/devices/:id" element={<DeviceJourney />} />
          
          <Route path="/technician" element={<TechnicianPortal />} />
          <Route path="/repair-decision/:id" element={<RepairDecision />} />
          
          {/* Catch-all redirect to dashboard */}
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
