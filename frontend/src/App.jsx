import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/auth/Login';
import HodLayout from './components/layout/HodLayout';
import HodDashboard from './pages/hod/HodDashboard';
import HodAcademics from './pages/hod/HodAcademics';
import HodFaculty from './pages/hod/HodFaculty';
import HodStudents from './pages/hod/HodStudents';
import HodApprovals from './pages/hod/HodApprovals';
import HodReports from './pages/hod/HodReports';
import HodCommunication from './pages/hod/HodCommunication';
import { HodProvider } from './data/HodContext';

function App() {
  return (
    <HodProvider>
      <BrowserRouter>
        <Routes>
          {/* Public / Authentication */}
          <Route path="/" element={<Login />} />

          {/* HOD Management Portal */}
          <Route path="/hod" element={<HodLayout />}>
            <Route index element={<Navigate to="/hod/dashboard" replace />} />
            <Route path="dashboard" element={<HodDashboard />} />
            <Route path="academics" element={<HodAcademics />} />
            <Route path="faculty" element={<HodFaculty />} />
            <Route path="students" element={<HodStudents />} />
            <Route path="approvals" element={<HodApprovals />} />
            <Route path="reports" element={<HodReports />} />
            <Route path="communication" element={<HodCommunication />} />
          </Route>

          {/* Catch-all redirect to HOD Dashboard */}
          <Route path="*" element={<Navigate to="/hod/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
    </HodProvider>
  );
}

export default App;
