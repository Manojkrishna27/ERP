
import { useState } from "react";

import {
  CalendarCheck,
  Clock,
  AlertTriangle,
  CheckCircle2,
  TrendingUp,
  Search,
  BookOpen,
  UserCheck,
} from "lucide-react";

import "./SubjectAttendance.css";

const attendanceData = [
  {
    code: "CS3491",
    subject: "Computer Networks",
    faculty: "Dr. Kumar",
    present: 46,
    absent: 4,
    total: 50,
  },
  {
    code: "CS3492",
    subject: "Database Management",
    faculty: "Prof. Priya",
    present: 43,
    absent: 7,
    total: 50,
  },
  {
    code: "CS3493",
    subject: "Operating Systems",
    faculty: "Dr. Ravi",
    present: 36,
    absent: 14,
    total: 50,
  },
  {
    code: "CS3494",
    subject: "Software Engineering",
    faculty: "Prof. Divya",
    present: 48,
    absent: 2,
    total: 50,
  },
  {
    code: "CS3495",
    subject: "Artificial Intelligence",
    faculty: "Dr. Meena",
    present: 44,
    absent: 6,
    total: 50,
  },
  {
    code: "CS3496",
    subject: "Professional Elective",
    faculty: "Prof. Arun",
    present: 40,
    absent: 10,
    total: 50,
  },
];

const attendanceHistory = [
  {
    date: "30 Nov 2026",
    day: "Monday",
    subject: "Computer Networks",
    code: "CS3491",
    time: "09:00 AM - 10:00 AM",
    status: "Present",
  },
  {
    date: "30 Nov 2026",
    day: "Monday",
    subject: "Database Management",
    code: "CS3492",
    time: "10:00 AM - 11:00 AM",
    status: "Present",
  },
  {
    date: "28 Nov 2026",
    day: "Saturday",
    subject: "Operating Systems",
    code: "CS3493",
    time: "11:15 AM - 12:15 PM",
    status: "Absent",
  },
  {
    date: "27 Nov 2026",
    day: "Friday",
    subject: "Software Engineering",
    code: "CS3494",
    time: "09:00 AM - 10:00 AM",
    status: "Present",
  },
  {
    date: "26 Nov 2026",
    day: "Thursday",
    subject: "Artificial Intelligence",
    code: "CS3495",
    time: "02:00 PM - 03:00 PM",
    status: "Present",
  },
  {
    date: "25 Nov 2026",
    day: "Wednesday",
    subject: "Professional Elective",
    code: "CS3496",
    time: "10:00 AM - 11:00 AM",
    status: "Absent",
  },
];

function SubjectAttendance() {
  const [searchTerm, setSearchTerm] = useState("");
  const [attendanceFilter, setAttendanceFilter] = useState("all");
  const [selectedSubject, setSelectedSubject] = useState("all");

  const totalClasses = attendanceData.reduce(
    (sum, subject) => sum + subject.total,
    0
  );

  const totalPresent = attendanceData.reduce(
    (sum, subject) => sum + subject.present,
    0
  );

  const totalAbsent = attendanceData.reduce(
    (sum, subject) => sum + subject.absent,
    0
  );

  const overallPercentage = Math.round(
    (totalPresent / totalClasses) * 100
  );

  const filteredSubjects = attendanceData.filter((subject) => {
    const matchesSearch =
      subject.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      subject.code.toLowerCase().includes(searchTerm.toLowerCase());

    const percentage = (subject.present / subject.total) * 100;

    const matchesFilter =
      attendanceFilter === "all" ||
      (attendanceFilter === "shortage" && percentage < 75) ||
      (attendanceFilter === "eligible" && percentage >= 75);

    return matchesSearch && matchesFilter;
  });

  const filteredHistory = attendanceHistory.filter((record) => {
    const matchesSubject =
      selectedSubject === "all" || record.code === selectedSubject;

    return matchesSubject;
  });

  return (
    <div className="subject-attendance-page">

      {/* Header */}
      <div className="attendance-page-header">
        <div>
          <span className="attendance-eyebrow">
            ACADEMIC MANAGEMENT
          </span>
          <h1>Subject Attendance</h1>
          <p>
            Monitor your attendance, review class history and check eligibility.
          </p>
        </div>

        <div className="attendance-header-icon">
          <CalendarCheck size={31} />
        </div>
      </div>

      {/* Summary Cards */}
      <div className="attendance-summary-grid">

        <div className="attendance-summary-card">
          <div className="attendance-summary-icon blue">
            <TrendingUp size={22} />
          </div>
          <div>
            <span>Overall Attendance</span>
            <h2>{overallPercentage}%</h2>
            <small>Current semester</small>
          </div>
        </div>

        <div className="attendance-summary-card">
          <div className="attendance-summary-icon green">
            <UserCheck size={22} />
          </div>
          <div>
            <span>Classes Attended</span>
            <h2>{totalPresent}</h2>
            <small>Present classes</small>
          </div>
        </div>

        <div className="attendance-summary-card">
          <div className="attendance-summary-icon red">
            <Clock size={22} />
          </div>
          <div>
            <span>Classes Absent</span>
            <h2>{totalAbsent}</h2>
            <small>Absent classes</small>
          </div>
        </div>

        <div className="attendance-summary-card">
          <div className="attendance-summary-icon gold">
            <BookOpen size={22} />
          </div>
          <div>
            <span>Total Classes</span>
            <h2>{totalClasses}</h2>
            <small>Conducted classes</small>
          </div>
        </div>

      </div>

      {/* Overall Attendance Progress */}
      <section className="attendance-panel overall-attendance-panel">
        <div className="attendance-section-heading">
          <div>
            <h2>Overall Attendance Progress</h2>
            <p>Your semester attendance compared with the minimum requirement.</p>
          </div>
          <CalendarCheck size={22} />
        </div>

        <div className="overall-progress-content">
          <div className="overall-percentage">
            <strong>{overallPercentage}%</strong>
            <span>Overall Attendance</span>
          </div>

          <div className="overall-progress-details">
            <div className="overall-progress-track">
              <div
                className="overall-progress-fill"
                style={{ width: `${overallPercentage}%` }}
              />
              <span className="minimum-marker" />
            </div>

            <div className="progress-labels">
              <span>0%</span>
              <span>Minimum required: 75%</span>
              <span>100%</span>
            </div>

            <div className={`eligibility-message ${
              overallPercentage >= 75 ? "eligible" : "shortage"
            }`}>
              {overallPercentage >= 75 ? (
                <CheckCircle2 size={18} />
              ) : (
                <AlertTriangle size={18} />
              )}

              <span>
                {overallPercentage >= 75
                  ? "Your overall attendance meets the 75% requirement."
                  : "Your overall attendance is below the 75% requirement."}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Subject-wise Attendance */}
      <section className="attendance-panel">
        <div className="attendance-section-heading">
          <div>
            <h2>Subject-wise Attendance</h2>
            <p>Check attendance percentage for each subject.</p>
          </div>
          <BookOpen size={22} />
        </div>

        <div className="attendance-controls">
          <div className="attendance-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search subject or code..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>

          <div className="attendance-filters">
            {[
              { value: "all", label: "All Subjects" },
              { value: "eligible", label: "Eligible" },
              { value: "shortage", label: "Shortage" },
            ].map((filter) => (
              <button
                key={filter.value}
                className={
                  attendanceFilter === filter.value ? "active" : ""
                }
                onClick={() => setAttendanceFilter(filter.value)}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        <div className="subject-attendance-list">
          {filteredSubjects.map((subject) => {
            const percentage = Math.round(
              (subject.present / subject.total) * 100
            );

            const isShortage = percentage < 75;

            return (
              <div className="subject-attendance-card" key={subject.code}>
                <div className="subject-attendance-top">
                  <div>
                    <h3>{subject.subject}</h3>
                    <span>
                      {subject.code} · {subject.faculty}
                    </span>
                  </div>

                  <div className={`attendance-percentage ${
                    isShortage ? "shortage-text" : "eligible-text"
                  }`}>
                    {percentage}%
                  </div>
                </div>

                <div className="subject-attendance-track">
                  <div
                    className={`subject-attendance-fill ${
                      isShortage ? "shortage-fill" : ""
                    }`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>

                <div className="subject-attendance-bottom">
                  <span>
                    Present: <strong>{subject.present}</strong>
                  </span>
                  <span>
                    Absent: <strong>{subject.absent}</strong>
                  </span>
                  <span>
                    Total: <strong>{subject.total}</strong>
                  </span>

                  <span className={`attendance-status ${
                    isShortage ? "shortage-status" : "eligible-status"
                  }`}>
                    {isShortage ? "Shortage Alert" : "Eligible"}
                  </span>
                </div>
              </div>
            );
          })}

          {filteredSubjects.length === 0 && (
            <div className="attendance-empty">
              No matching subjects found.
            </div>
          )}
        </div>
      </section>

      {/* Attendance History */}
      <section className="attendance-panel attendance-history-panel">
        <div className="attendance-section-heading">
          <div>
            <h2>Attendance History</h2>
            <p>Review your recent subject-wise attendance records.</p>
          </div>
          <Clock size={22} />
        </div>

        <div className="history-filter">
          <label htmlFor="attendance-subject-filter">
            Filter by subject
          </label>

          <select
            id="attendance-subject-filter"
            value={selectedSubject}
            onChange={(event) => setSelectedSubject(event.target.value)}
          >
            <option value="all">All Subjects</option>
            {attendanceData.map((subject) => (
              <option key={subject.code} value={subject.code}>
                {subject.subject}
              </option>
            ))}
          </select>
        </div>

        <div className="attendance-history-table-wrapper">
          <table className="attendance-history-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Subject</th>
                <th>Class Time</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredHistory.map((record, index) => (
                <tr key={`${record.code}-${record.date}-${index}`}>
                  <td>
                    <div className="history-date">
                      <strong>{record.date}</strong>
                      <span>{record.day}</span>
                    </div>
                  </td>

                  <td>
                    <div className="history-subject">
                      <strong>{record.subject}</strong>
                      <span>{record.code}</span>
                    </div>
                  </td>

                  <td>{record.time}</td>

                  <td>
                    <span className={`history-status ${
                      record.status.toLowerCase()
                    }`}>
                      {record.status === "Present" ? (
                        <CheckCircle2 size={14} />
                      ) : (
                        <AlertTriangle size={14} />
                      )}
                      {record.status}
                    </span>
                  </td>
                </tr>
              ))}

              {filteredHistory.length === 0 && (
                <tr>
                  <td colSpan="4" className="attendance-empty">
                    No attendance records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Attendance Guidelines */}
      <div className="attendance-guidelines">
        <AlertTriangle size={20} />

        <div>
          <strong>Attendance Guidelines</strong>
          <p>
            Students should maintain at least 75% attendance to meet the
            minimum eligibility requirement. Contact your department if
            you find any discrepancy in your attendance records.
          </p>
        </div>
      </div>

      <div className="attendance-sample-note">
        <CheckCircle2 size={16} />
        Sample attendance data is displayed for frontend development.
        Actual records will be connected through the backend.
      </div>

    </div>
  );
}

export default SubjectAttendance;
