
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/auth/Login";

// Student Portal
import StudentLayout from "./layouts/StudentLayout";
import Dashboard from "./pages/student/Dashboard";
import Academics from "./pages/student/academics/Academics";
import Attendance from "./pages/student/attendance/Attendance";
import Fees from "./pages/student/fees/Fees";
import Services from "./pages/student/services/Services";
import Communication from "./pages/student/communication/Communication";
import Career from "./pages/student/career/Career";
import Settings from "./pages/student/settings/Settings";

// HOD Portal
import HodLayout from "./components/layout/HodLayout";
import HodDashboard from "./pages/hod/HodDashboard";
import HodAcademics from "./pages/hod/HodAcademics";
import HodFaculty from "./pages/hod/HodFaculty";
import HodStudents from "./pages/hod/HodStudents";
import HodApprovals from "./pages/hod/HodApprovals";
import HodReports from "./pages/hod/HodReports";
import HodCommunication from "./pages/hod/HodCommunication";
import { HodProvider } from "./data/HodContext";

function App() {
  return (
    <HodProvider>
      <BrowserRouter>
        <Routes>
          {/* Login */}
          <Route path="/" element={<Login />} />

          {/* Student Portal */}
          <Route path="/student" element={<StudentLayout />}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="academics" element={<Academics />} />
            <Route path="attendance" element={<Attendance />} />
            <Route path="fees" element={<Fees />} />
            <Route path="services" element={<Services />} />
            <Route path="communication" element={<Communication />} />
            <Route path="career" element={<Career />} />
            <Route path="settings" element={<Settings />} />
          </Route>

          {/* HOD Portal */}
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

          {/* Unknown routes */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </HodProvider>
  );
}

export default App;
