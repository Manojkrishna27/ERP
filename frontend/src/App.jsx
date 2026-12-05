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

// Faculty Portal
import { FacultyProvider } from "./data/FacultyContext";
import FacultyLayout from "./components/layout/FacultyLayout";
import FacultyDashboard from "./pages/faculty/FacultyDashboard";
import FacultySubjects from "./pages/faculty/FacultySubjects";
import FacultySubjectDetail from "./pages/faculty/FacultySubjectDetail";
import FacultyClasses from "./pages/faculty/FacultyClasses";
import FacultyStudents from "./pages/faculty/FacultyStudents";
import FacultyTimetable from "./pages/faculty/FacultyTimetable";
import FacultyCalendar from "./pages/faculty/FacultyCalendar";
import FacultyMaterials from "./pages/faculty/FacultyMaterials";
import FacultyAnnouncements from "./pages/faculty/FacultyAnnouncements";
import FacultyAssignments from "./pages/faculty/FacultyAssignments";
import FacultyMarkAttendance from "./pages/faculty/FacultyMarkAttendance";
import FacultyAttendanceHistory from "./pages/faculty/FacultyAttendanceHistory";
import FacultyAttendanceShortage from "./pages/faculty/FacultyAttendanceShortage";
import FacultyAssessments from "./pages/faculty/FacultyAssessments";
import FacultyEnterMarks from "./pages/faculty/FacultyEnterMarks";
import FacultyAssignmentEvaluation from "./pages/faculty/FacultyAssignmentEvaluation";
import FacultyStudentPerformance from "./pages/faculty/FacultyStudentPerformance";
import FacultyAdvisees from "./pages/faculty/FacultyAdvisees";
import FacultyMentoring from "./pages/faculty/FacultyMentoring";
import FacultyStudentConcerns from "./pages/faculty/FacultyStudentConcerns";
import FacultyNotices from "./pages/faculty/FacultyNotices";
import FacultyNotifications from "./pages/faculty/FacultyNotifications";
import FacultyMessages from "./pages/faculty/FacultyMessages";
import FacultyLeaveRequests from "./pages/faculty/FacultyLeaveRequests";
import FacultyOnDutyRequests from "./pages/faculty/FacultyOnDutyRequests";
import FacultyAttendanceCorrection from "./pages/faculty/FacultyAttendanceCorrection";
import FacultyWorkload from "./pages/faculty/FacultyWorkload";
import FacultyResourceRequests from "./pages/faculty/FacultyResourceRequests";
import FacultyCoursePlans from "./pages/faculty/FacultyCoursePlans";
import FacultyReports from "./pages/faculty/FacultyReports";
import FacultyProfile from "./pages/faculty/FacultyProfile";

function App() {
  return (
    <HodProvider>
      <FacultyProvider>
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

            {/* Faculty Portal */}
            <Route path="/faculty" element={<FacultyLayout />}>
              <Route index element={<Navigate to="/faculty/dashboard" replace />} />
              <Route path="dashboard" element={<FacultyDashboard />} />
              <Route path="subjects" element={<FacultySubjects />} />
              <Route path="subjects/:subjectId" element={<FacultySubjectDetail />} />
              <Route path="classes" element={<FacultyClasses />} />
              <Route path="students" element={<FacultyStudents />} />
              <Route path="timetable" element={<FacultyTimetable />} />
              <Route path="calendar" element={<FacultyCalendar />} />
              <Route path="materials" element={<FacultyMaterials />} />
              <Route path="announcements" element={<FacultyAnnouncements />} />
              <Route path="assignments" element={<FacultyAssignments />} />
              <Route path="attendance/mark" element={<FacultyMarkAttendance />} />
              <Route path="attendance/history" element={<FacultyAttendanceHistory />} />
              <Route path="attendance/reports" element={<FacultyReports defaultType="attendance" />} />
              <Route path="attendance/shortage" element={<FacultyAttendanceShortage />} />
              <Route path="assessments/quizzes" element={<FacultyAssessments mode="quizzes" />} />
              <Route path="assessments/internal" element={<FacultyAssessments mode="internal" />} />
              <Route path="assessments/marks" element={<FacultyEnterMarks />} />
              <Route path="assessments/evaluation" element={<FacultyAssignmentEvaluation />} />
              <Route path="assessments/performance" element={<FacultyStudentPerformance />} />
              <Route path="support/advisees" element={<FacultyAdvisees />} />
              <Route path="support/mentoring" element={<FacultyMentoring />} />
              <Route path="support/concerns" element={<FacultyStudentConcerns />} />
              <Route path="communication/notices" element={<FacultyNotices />} />
              <Route path="communication/notifications" element={<FacultyNotifications />} />
              <Route path="communication/messages" element={<FacultyMessages />} />
              <Route path="requests/leave" element={<FacultyLeaveRequests />} />
              <Route path="requests/onduty" element={<FacultyOnDutyRequests />} />
              <Route path="requests/correction" element={<FacultyAttendanceCorrection />} />
              <Route path="requests/workload" element={<FacultyWorkload />} />
              <Route path="requests/resources" element={<FacultyResourceRequests />} />
              <Route path="requests/course-plans" element={<FacultyCoursePlans />} />
              <Route path="reports" element={<FacultyReports />} />
              <Route path="profile" element={<FacultyProfile />} />
            </Route>

            {/* Unknown routes */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </FacultyProvider>
    </HodProvider>
  );
}

export default App;
