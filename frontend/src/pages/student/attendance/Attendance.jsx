
import { useState } from "react";

import {
  CalendarDays,
  BookOpen,
  FileText,
  ClipboardList,
  CheckCircle2,
  AlertCircle,
  
  Search,
  ArrowLeft,
} from "lucide-react";

import LeaveApplication from "./LeaveApplication";
import AttendanceCorrection from "./AttendanceCorrection";

import "./Attendance.css";

const subjectAttendance = [
  {
    code: "CS3491",
    subject: "Computer Networks",
    attended: 46,
    total: 50,
    percentage: 92,
  },
  {
    code: "CS3492",
    subject: "Database Management",
    attended: 43,
    total: 50,
    percentage: 86,
  },
  {
    code: "CS3493",
    subject: "Operating Systems",
    attended: 36,
    total: 50,
    percentage: 72,
  },
  {
    code: "CS3494",
    subject: "Software Engineering",
    attended: 48,
    total: 50,
    percentage: 96,
  },
  {
    code: "CS3495",
    subject: "Artificial Intelligence",
    attended: 44,
    total: 50,
    percentage: 88,
  },
  {
    code: "CS3496",
    subject: "Professional Elective",
    attended: 40,
    total: 50,
    percentage: 80,
  },
];

const dailyAttendance = [
  {
    date: "30 Nov 2026",
    day: "Monday",
    subject: "Computer Networks",
    code: "CS3491",
    time: "09:00 AM",
    status: "Present",
  },
  {
    date: "30 Nov 2026",
    day: "Monday",
    subject: "Database Management",
    code: "CS3492",
    time: "10:00 AM",
    status: "Present",
  },
  {
    date: "28 Nov 2026",
    day: "Saturday",
    subject: "Operating Systems",
    code: "CS3493",
    time: "11:00 AM",
    status: "Absent",
  },
  {
    date: "28 Nov 2026",
    day: "Saturday",
    subject: "Software Engineering",
    code: "CS3494",
    time: "01:00 PM",
    status: "Present",
  },
  {
    date: "27 Nov 2026",
    day: "Friday",
    subject: "Artificial Intelligence",
    code: "CS3495",
    time: "09:00 AM",
    status: "Present",
  },
  {
    date: "26 Nov 2026",
    day: "Thursday",
    subject: "Professional Elective",
    code: "CS3496",
    time: "10:00 AM",
    status: "Present",
  },
  {
    date: "25 Nov 2026",
    day: "Wednesday",
    subject: "Operating Systems",
    code: "CS3493",
    time: "11:00 AM",
    status: "Absent",
  },
];

function Attendance() {
  const [activeTab, setActiveTab] = useState("subject");
  const [searchTerm, setSearchTerm] = useState("");
  const [attendanceFilter, setAttendanceFilter] = useState("all");

  const totalAttended = subjectAttendance.reduce(
    (sum, subject) => sum + subject.attended,
    0
  );

  const totalClasses = subjectAttendance.reduce(
    (sum, subject) => sum + subject.total,
    0
  );

  const overallPercentage = (
    (totalAttended / totalClasses) *
    100
  ).toFixed(1);

  const eligibleSubjects = subjectAttendance.filter(
    (subject) => subject.percentage >= 75
  ).length;

  const shortageSubjects = subjectAttendance.filter(
    (subject) => subject.percentage < 75
  ).length;

  const filteredSubjects = subjectAttendance.filter((subject) => {
    const matchesSearch =
      subject.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      subject.code.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesFilter =
      attendanceFilter === "all" ||
      (attendanceFilter === "eligible" && subject.percentage >= 75) ||
      (attendanceFilter === "shortage" && subject.percentage < 75);

    return matchesSearch && matchesFilter;
  });

  const filteredDailyAttendance = dailyAttendance.filter((record) => {
    return (
      record.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.date.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  const renderAttendanceOverview = () => (
    <>
      {/* Summary Cards */}
      <div className="attendance-summary">

        <div className="attendance-summary-card">
          <div className="attendance-summary-icon">
            <CalendarDays size={22} />
          </div>

          <div>
            <span>Overall Attendance</span>
            <h2>{overallPercentage}%</h2>
            <small>Current semester</small>
          </div>
        </div>

        <div className="attendance-summary-card">
          <div className="attendance-summary-icon">
            <BookOpen size={22} />
          </div>

          <div>
            <span>Total Classes</span>
            <h2>{totalClasses}</h2>
            <small>{totalAttended} classes attended</small>
          </div>
        </div>

        <div className="attendance-summary-card">
          <div className="attendance-summary-icon">
            <CheckCircle2 size={22} />
          </div>

          <div>
            <span>Eligible Subjects</span>
            <h2>{eligibleSubjects}</h2>
            <small>Attendance 75% or above</small>
          </div>
        </div>

        <div className="attendance-summary-card">
          <div className="attendance-summary-icon">
            <AlertCircle size={22} />
          </div>

          <div>
            <span>Shortage Subjects</span>
            <h2>{shortageSubjects}</h2>
            <small>Below 75% attendance</small>
          </div>
        </div>

      </div>

      {/* Overall Progress */}
      <div className="attendance-progress-panel">

        <div className="attendance-progress-heading">
          <div>
            <h2>Overall Attendance Progress</h2>
            <p>Your semester attendance performance</p>
          </div>

          <strong>{overallPercentage}%</strong>
        </div>

        <div className="attendance-progress-track">
          <div
            className="attendance-progress-fill"
            style={{ width: `${overallPercentage}%` }}
          />
        </div>

        <div className="attendance-progress-footer">
          <span>Minimum required: 75%</span>
          <span>
            {totalAttended} / {totalClasses} Classes
          </span>
        </div>

      </div>

      {/* Subject / Daily Tabs */}
      <div className="attendance-content-panel">

        <div className="attendance-tabs">
          <button
            className={activeTab === "subject" ? "active" : ""}
            onClick={() => setActiveTab("subject")}
          >
            <BookOpen size={17} />
            Subject-wise Attendance
          </button>

          <button
            className={activeTab === "daily" ? "active" : ""}
            onClick={() => setActiveTab("daily")}
          >
            <CalendarDays size={17} />
            Daily Attendance History
          </button>
        </div>

        {/* Subject-wise Attendance */}
        {activeTab === "subject" && (
          <div className="attendance-section">

            <div className="attendance-section-heading">
              <div>
                <h2>Subject Attendance</h2>
                <p>View your attendance percentage for each subject</p>
              </div>
            </div>

            <div className="attendance-filters">

              <div className="attendance-search">
                <Search size={17} />

                <input
                  type="text"
                  placeholder="Search subject or code..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <select
                className="attendance-filter-select"
                value={attendanceFilter}
                onChange={(e) => setAttendanceFilter(e.target.value)}
              >
                <option value="all">All Subjects</option>
                <option value="eligible">Eligible Subjects</option>
                <option value="shortage">Shortage Subjects</option>
              </select>

            </div>

            <div className="subject-attendance-grid">

              {filteredSubjects.map((subject) => (
                <div
                  className="subject-attendance-card"
                  key={subject.code}
                >

                  <div className="subject-attendance-top">
                    <div>
                      <span>{subject.code}</span>
                      <h3>{subject.subject}</h3>
                    </div>

                    <span
                      className={`attendance-status ${
                        subject.percentage >= 75
                          ? "eligible"
                          : "shortage"
                      }`}
                    >
                      {subject.percentage >= 75
                        ? "Eligible"
                        : "Shortage"}
                    </span>
                  </div>

                  <div className="subject-attendance-percentage">
                    <strong>{subject.percentage}%</strong>

                    <span>
                      {subject.attended}/{subject.total} Classes
                    </span>
                  </div>

                  <div className="subject-attendance-progress">
                    <div
                      style={{
                        width: `${subject.percentage}%`,
                      }}
                      className={
                        subject.percentage >= 75
                          ? "eligible-progress"
                          : "shortage-progress"
                      }
                    />
                  </div>

                  <div className="subject-attendance-footer">
                    <span>Required: 75%</span>

                    <span>
                      {subject.total - subject.attended} Absences
                    </span>
                  </div>

                </div>
              ))}

              {filteredSubjects.length === 0 && (
                <p className="attendance-empty">
                  No matching subjects found.
                </p>
              )}

            </div>

          </div>
        )}

        {/* Daily Attendance */}
        {activeTab === "daily" && (
          <div className="attendance-section">

            <div className="attendance-section-heading">
              <div>
                <h2>Daily Attendance History</h2>
                <p>Check your daily subject-wise attendance records</p>
              </div>
            </div>

            <div className="attendance-filters">

              <div className="attendance-search">
                <Search size={17} />

                <input
                  type="text"
                  placeholder="Search subject, code or date..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

            </div>

            <div className="attendance-table-wrapper">

              <table className="attendance-table">

                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Day</th>
                    <th>Subject</th>
                    <th>Subject Code</th>
                    <th>Class Time</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>

                  {filteredDailyAttendance.map((record, index) => (
                    <tr key={index}>
                      <td>{record.date}</td>
                      <td>{record.day}</td>
                      <td>{record.subject}</td>
                      <td>{record.code}</td>
                      <td>{record.time}</td>

                      <td>
                        <span
                          className={`attendance-status ${
                            record.status === "Present"
                              ? "eligible"
                              : "shortage"
                          }`}
                        >
                          {record.status}
                        </span>
                      </td>
                    </tr>
                  ))}

                  {filteredDailyAttendance.length === 0 && (
                    <tr>
                      <td colSpan="6" className="attendance-empty">
                        No attendance records found.
                      </td>
                    </tr>
                  )}

                </tbody>

              </table>

            </div>

          </div>
        )}

      </div>

      {/* Guidelines */}
      <div className="attendance-guidelines">

        <div>
          <AlertCircle size={20} />
          <h3>Attendance Guidelines</h3>
        </div>

        <ul>
          <li>Maintain at least 75% attendance in every subject.</li>
          <li>Check your attendance regularly.</li>
          <li>Submit leave applications when you are unable to attend classes.</li>
          <li>Report incorrect attendance entries through Attendance Correction.</li>
        </ul>

      </div>
    </>
  );

  return (
    <div className="attendance-page">

      {/* Header */}
      <div className="attendance-header">
        <div>
          <span className="attendance-eyebrow">
            STUDENT ACADEMIC RECORDS
          </span>

          <h1>Attendance & Leave</h1>

          <p>
            Monitor attendance, apply for leave and request attendance corrections.
          </p>
        </div>

        <div className="attendance-header-icon">
          <ClipboardList size={30} />
        </div>
      </div>

      {/* Main Navigation */}
      <div className="attendance-main-navigation">

        <button
          className={
            activeTab === "subject" || activeTab === "daily"
              ? "active"
              : ""
          }
          onClick={() => setActiveTab("subject")}
        >
          <BookOpen size={17} />
          Attendance Overview
        </button>

        <button
          className={activeTab === "leave" ? "active" : ""}
          onClick={() => setActiveTab("leave")}
        >
          <FileText size={17} />
          Leave Application
        </button>

        <button
          className={activeTab === "correction" ? "active" : ""}
          onClick={() => setActiveTab("correction")}
        >
          <ClipboardList size={17} />
          Attendance Correction
        </button>

      </div>

      {/* Module Content */}
      {activeTab === "subject" || activeTab === "daily" ? (
        renderAttendanceOverview()
      ) : (
        <div className="attendance-submodule">

          <button
            className="attendance-back-button"
            onClick={() => setActiveTab("subject")}
          >
            <ArrowLeft size={16} />
            Back to Attendance Overview
          </button>

          {activeTab === "leave" && <LeaveApplication />}

          {activeTab === "correction" && <AttendanceCorrection />}

        </div>
      )}

    </div>
  );
}

export default Attendance;
