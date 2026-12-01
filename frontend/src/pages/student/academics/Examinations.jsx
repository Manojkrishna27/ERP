
import { useState } from "react";

import {
  CalendarDays,
  Clock,
  GraduationCap,
  MapPin,
  Ticket,
  Download,
  BookOpen,
  CheckCircle2,
  AlertCircle,
  Building2,
  Award,
} from "lucide-react";

import "./Examinations.css";

// Sample examination schedule
const exams = [
  {
    id: 1,
    code: "CS3491",
    subject: "Computer Networks",
    date: "15 Dec 2026",
    day: "Tuesday",
    time: "10:00 AM - 01:00 PM",
    session: "FN",
    room: "Exam Hall 101",
    status: "Upcoming",
  },
  {
    id: 2,
    code: "CS3492",
    subject: "Database Management",
    date: "17 Dec 2026",
    day: "Thursday",
    time: "10:00 AM - 01:00 PM",
    session: "FN",
    room: "Exam Hall 102",
    status: "Upcoming",
  },
  {
    id: 3,
    code: "CS3493",
    subject: "Operating Systems",
    date: "19 Dec 2026",
    day: "Saturday",
    time: "02:00 PM - 05:00 PM",
    session: "AN",
    room: "Exam Hall 103",
    status: "Upcoming",
  },
  {
    id: 4,
    code: "CS3494",
    subject: "Software Engineering",
    date: "21 Dec 2026",
    day: "Monday",
    time: "10:00 AM - 01:00 PM",
    session: "FN",
    room: "Exam Hall 104",
    status: "Upcoming",
  },
];

// Sample results
const results = [
  {
    code: "CS3491",
    subject: "Computer Networks",
    internal: 42,
    external: 48,
    total: 90,
    grade: "O",
    result: "Pass",
  },
  {
    code: "CS3492",
    subject: "Database Management",
    internal: 39,
    external: 44,
    total: 83,
    grade: "A+",
    result: "Pass",
  },
  {
    code: "CS3493",
    subject: "Operating Systems",
    internal: 35,
    external: 41,
    total: 76,
    grade: "A",
    result: "Pass",
  },
  {
    code: "CS3494",
    subject: "Software Engineering",
    internal: 43,
    external: 46,
    total: 89,
    grade: "O",
    result: "Pass",
  },
];

const examTabs = [
  { id: "schedule", label: "Exam Schedule", icon: CalendarDays },
  { id: "hallticket", label: "Hall Ticket", icon: Ticket },
  { id: "seating", label: "Seating Details", icon: MapPin },
  { id: "results", label: "Results", icon: Award },
];

function Examinations() {
  const [activeTab, setActiveTab] = useState("schedule");

  const [selectedExam, setSelectedExam] = useState(exams[0]);

  const [showExamDetails, setShowExamDetails] = useState(false);

  const [resultMessage, setResultMessage] = useState("");

  const handleDocumentAction = (documentName) => {
    setResultMessage(
      `${documentName} will be available for download after backend integration.`
    );
  };

  return (
    <div className="examinations-page">

      {/* Header */}
      <section className="examinations-header">
        <div>
          <span className="examinations-eyebrow">
            STUDENT PORTAL / ACADEMICS / EXAMINATIONS
          </span>

          <h1>Examinations</h1>

          <p>
            Manage your examination schedule, hall tickets, seating
            information and academic results.
          </p>
        </div>

        <div className="examinations-header-icon">
          <GraduationCap size={31} />
        </div>
      </section>

      {/* Summary Cards */}
      <section className="exam-summary-grid">

        <div className="exam-summary-card">
          <div className="exam-summary-icon blue">
            <CalendarDays size={22} />
          </div>

          <div>
            <span>Scheduled Exams</span>
            <h2>{exams.length}</h2>
            <p>Current examination cycle</p>
          </div>
        </div>

        <div className="exam-summary-card">
          <div className="exam-summary-icon orange">
            <Clock size={22} />
          </div>

          <div>
            <span>Upcoming Exams</span>
            <h2>{exams.length}</h2>
            <p>Prepare in advance</p>
          </div>
        </div>

        <div className="exam-summary-card">
          <div className="exam-summary-icon green">
            <CheckCircle2 size={22} />
          </div>

          <div>
            <span>Published Results</span>
            <h2>{results.length}</h2>
            <p>Sample subject results</p>
          </div>
        </div>

        <div className="exam-summary-card">
          <div className="exam-summary-icon purple">
            <Ticket size={22} />
          </div>

          <div>
            <span>Hall Ticket</span>
            <h2>Pending</h2>
            <p>Awaiting publication</p>
          </div>
        </div>

      </section>

      {/* Tabs */}
      <section className="exam-tabs">
        {examTabs.map((tab) => {
          const Icon = tab.icon;

          return (
            <button
              key={tab.id}
              className={activeTab === tab.id ? "active" : ""}
              onClick={() => {
                setActiveTab(tab.id);
                setResultMessage("");
              }}
            >
              <Icon size={17} />
              {tab.label}
            </button>
          );
        })}
      </section>

      {/* Exam Schedule */}
      {activeTab === "schedule" && (
        <section className="exam-content-panel">

          <div className="exam-panel-heading">
            <div>
              <h2>Semester V Examination Schedule</h2>
              <p>December 2026 · Sample examination timetable</p>
            </div>

            <CalendarDays size={22} />
          </div>

          <div className="exam-notice">
            <AlertCircle size={18} />

            <span>
              Please verify the official examination timetable
              published by your college before attending exams.
            </span>
          </div>

          <div className="exam-schedule-list">

            {exams.map((exam) => (
              <div className="exam-schedule-card" key={exam.id}>

                <div className="exam-date-box">
                  <strong>{exam.date.split(" ")[0]}</strong>
                  <span>{exam.date.split(" ")[1]}</span>
                </div>

                <div className="exam-schedule-info">
                  <h3>{exam.subject}</h3>

                  <span className="exam-subject-code">
                    {exam.code}
                  </span>

                  <div className="exam-schedule-meta">
                    <span>
                      <CalendarDays size={14} />
                      {exam.day}
                    </span>

                    <span>
                      <Clock size={14} />
                      {exam.time}
                    </span>
                  </div>
                </div>

                <div className="exam-schedule-actions">
                  <span className="exam-upcoming-status">
                    Upcoming
                  </span>

                  <button
                    onClick={() => {
                      setSelectedExam(exam);
                      setShowExamDetails(true);
                    }}
                  >
                    View Details
                  </button>
                </div>

              </div>
            ))}

          </div>
        </section>
      )}

      {/* Hall Ticket */}
      {activeTab === "hallticket" && (
        <section className="exam-content-panel">

          <div className="exam-panel-heading">
            <div>
              <h2>Hall Ticket Information</h2>
              <p>Semester V university examination</p>
            </div>

            <Ticket size={22} />
          </div>

          <div className="hall-ticket-card">

            <div className="hall-ticket-top">
              <div className="hall-ticket-logo">
                <GraduationCap size={27} />
              </div>

              <div>
                <h3>Sri Venkateswara Engineering College</h3>
                <span>EXAMINATION HALL TICKET</span>
              </div>
            </div>

            <div className="hall-ticket-status">
              <Clock size={18} />
              <div>
                <strong>Hall Ticket Not Yet Published</strong>
                <p>
                  Your hall ticket will appear here once it is
                  released by the examination department.
                </p>
              </div>
            </div>

            <div className="hall-ticket-details">
              <div>
                <span>Student Name</span>
                <strong>Sample Student</strong>
              </div>

              <div>
                <span>Register Number</span>
                <strong>2024-CSE-042</strong>
              </div>

              <div>
                <span>Department</span>
                <strong>Computer Science & Engineering</strong>
              </div>

              <div>
                <span>Semester</span>
                <strong>V Semester</strong>
              </div>
            </div>

            <button
              className="exam-document-button"
              onClick={() => handleDocumentAction("Hall ticket")}
              disabled
            >
              <Download size={17} />
              Download Hall Ticket
            </button>

            <p className="exam-demo-note">
              Sample student information only. Official hall ticket
              details will be connected to the student account later.
            </p>

          </div>
        </section>
      )}

      {/* Seating Details */}
      {activeTab === "seating" && (
        <section className="exam-content-panel">

          <div className="exam-panel-heading">
            <div>
              <h2>Examination Seating Details</h2>
              <p>Sample seating information for upcoming examinations</p>
            </div>

            <MapPin size={22} />
          </div>

          <div className="seating-student-card">
            <div className="seating-student-icon">
              <Building2 size={25} />
            </div>

            <div>
              <span>Student Examination Details</span>
              <h3>2024-CSE-042</h3>
              <p>Computer Science & Engineering</p>
            </div>
          </div>

          <div className="seating-table-wrapper">
            <table className="seating-table">
              <thead>
                <tr>
                  <th>Subject</th>
                  <th>Exam Date</th>
                  <th>Session</th>
                  <th>Exam Hall</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {exams.map((exam) => (
                  <tr key={exam.id}>
                    <td>
                      <strong>{exam.subject}</strong>
                      <span>{exam.code}</span>
                    </td>

                    <td>{exam.date}</td>
                    <td>{exam.session}</td>
                    <td>{exam.room}</td>

                    <td>
                      <span className="seating-pending">
                        Tentative
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="exam-notice seating-notice">
            <AlertCircle size={18} />

            <span>
              Seating arrangements shown are sample details.
              Confirm your final hall and seat number from the
              official examination department.
            </span>
          </div>

        </section>
      )}

      {/* Results */}
      {activeTab === "results" && (
        <section className="exam-content-panel">

          <div className="exam-panel-heading">
            <div>
              <h2>Academic Examination Results</h2>
              <p>Sample subject-wise marks and grades</p>
            </div>

            <Award size={22} />
          </div>

          <div className="result-summary">

            <div>
              <span>Subjects Listed</span>
              <strong>{results.length}</strong>
            </div>

            <div>
              <span>Subjects Passed</span>
              <strong>{results.filter((item) => item.result === "Pass").length}</strong>
            </div>

            <div>
              <span>Average Marks</span>
              <strong>
                {(
                  results.reduce((sum, item) => sum + item.total, 0) /
                  results.length
                ).toFixed(1)}%
              </strong>
            </div>

          </div>

          <div className="results-table-wrapper">
            <table className="results-table">
              <thead>
                <tr>
                  <th>Subject</th>
                  <th>Internal</th>
                  <th>External</th>
                  <th>Total</th>
                  <th>Grade</th>
                  <th>Result</th>
                </tr>
              </thead>

              <tbody>
                {results.map((item) => (
                  <tr key={item.code}>
                    <td>
                      <strong>{item.subject}</strong>
                      <span>{item.code}</span>
                    </td>

                    <td>{item.internal}/50</td>
                    <td>{item.external}/50</td>
                    <td>
                      <strong>{item.total}/100</strong>
                    </td>

                    <td>
                      <span className="result-grade">
                        {item.grade}
                      </span>
                    </td>

                    <td>
                      <span className="result-pass">
                        {item.result}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <button
            className="exam-document-button"
            onClick={() => handleDocumentAction("Result statement")}
          >
            <Download size={17} />
            Download Result Statement
          </button>

          {resultMessage && (
            <p className="exam-demo-note">{resultMessage}</p>
          )}

          <p className="exam-demo-note">
            These are sample marks for interface demonstration only.
            They are not official examination results.
          </p>

        </section>
      )}

      {/* Exam Details Modal */}
      {showExamDetails && selectedExam && (
        <div
          className="exam-modal-overlay"
          onClick={() => setShowExamDetails(false)}
        >
          <div
            className="exam-details-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="exam-details-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="exam-modal-heading">
              <div>
                <span>EXAMINATION DETAILS</span>
                <h2 id="exam-details-title">
                  {selectedExam.subject}
                </h2>
              </div>

              <button
                onClick={() => setShowExamDetails(false)}
                aria-label="Close examination details"
              >
                ×
              </button>
            </div>

            <div className="exam-modal-details">

              <div>
                <CalendarDays size={19} />
                <span>
                  <small>Examination Date</small>
                  <strong>{selectedExam.date}</strong>
                </span>
              </div>

              <div>
                <Clock size={19} />
                <span>
                  <small>Examination Time</small>
                  <strong>{selectedExam.time}</strong>
                </span>
              </div>

              <div>
                <BookOpen size={19} />
                <span>
                  <small>Subject Code</small>
                  <strong>{selectedExam.code}</strong>
                </span>
              </div>

              <div>
                <MapPin size={19} />
                <span>
                  <small>Sample Exam Hall</small>
                  <strong>{selectedExam.room}</strong>
                </span>
              </div>

            </div>

            <button
              className="exam-modal-close"
              onClick={() => setShowExamDetails(false)}
            >
              Close Details
            </button>

          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="examinations-footer">
        <GraduationCap size={16} />
        <span>
          Sri Venkateswara Engineering College · Examination Management
        </span>
      </footer>

    </div>
  );
}

export default Examinations;
