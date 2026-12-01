
import { useState } from "react";

import {
  Award,
  BookOpen,
  TrendingUp,
  GraduationCap,
  Target,
  ChartNoAxesCombined,
  ClipboardList,
  CheckCircle,
  Search,
} from "lucide-react";

import "./MarksProgress.css";

const subjects = [
  {
    code: "CS3491",
    name: "Computer Networks",
    test1: 22,
    test2: 24,
    assignment: 9,
    internal: 24,
    external: 65,
    total: 89,
    grade: "O",
    status: "Excellent",
  },
  {
    code: "CS3492",
    name: "Database Management Systems",
    test1: 20,
    test2: 23,
    assignment: 8,
    internal: 22,
    external: 61,
    total: 83,
    grade: "A+",
    status: "Very Good",
  },
  {
    code: "CS3493",
    name: "Operating Systems",
    test1: 19,
    test2: 21,
    assignment: 8,
    internal: 21,
    external: 57,
    total: 78,
    grade: "A",
    status: "Good",
  },
  {
    code: "CS3494",
    name: "Software Engineering",
    test1: 24,
    test2: 25,
    assignment: 10,
    internal: 25,
    external: 67,
    total: 92,
    grade: "O",
    status: "Excellent",
  },
  {
    code: "CS3495",
    name: "Artificial Intelligence",
    test1: 21,
    test2: 22,
    assignment: 9,
    internal: 23,
    external: 60,
    total: 83,
    grade: "A+",
    status: "Very Good",
  },
  {
    code: "CS3496",
    name: "Professional Elective",
    test1: 18,
    test2: 20,
    assignment: 8,
    internal: 20,
    external: 55,
    total: 75,
    grade: "A",
    status: "Good",
  },
];

const semesterResults = [
  { semester: "Semester 1", gpa: 8.2, credits: 22 },
  { semester: "Semester 2", gpa: 8.5, credits: 23 },
  { semester: "Semester 3", gpa: 8.7, credits: 24 },
  { semester: "Semester 4", gpa: 9.0, credits: 24 },
  { semester: "Semester 5", gpa: 8.8, credits: 23 },
];

const gradeDistribution = [
  { grade: "O", count: 2 },
  { grade: "A+", count: 2 },
  { grade: "A", count: 2 },
  { grade: "B+", count: 0 },
  { grade: "B", count: 0 },
];

function MarksProgress() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTab, setSelectedTab] = useState("all");

  const filteredSubjects = subjects.filter((subject) => {
    const matchesSearch =
      subject.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      subject.code.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesGrade =
      selectedTab === "all" || subject.grade === selectedTab;

    return matchesSearch && matchesGrade;
  });

  return (
    <div className="marks-progress-page">

      {/* Header */}
      <div className="marks-page-header">
        <div>
          <span className="marks-eyebrow">ACADEMIC MANAGEMENT</span>
          <h1>Marks & Progress</h1>
          <p>
            Track your academic performance, internal marks and semester progress.
          </p>
        </div>

        <div className="marks-header-icon">
          <GraduationCap size={32} />
        </div>
      </div>

      {/* Academic Summary */}
      <div className="marks-summary-grid">

        <div className="marks-summary-card">
          <div className="marks-summary-icon purple">
            <Award size={22} />
          </div>
          <div>
            <span>Current CGPA</span>
            <h2>8.64</h2>
            <small>Out of 10.00</small>
          </div>
        </div>

        <div className="marks-summary-card">
          <div className="marks-summary-icon blue">
            <TrendingUp size={22} />
          </div>
          <div>
            <span>Latest GPA</span>
            <h2>8.80</h2>
            <small>Semester 5</small>
          </div>
        </div>

        <div className="marks-summary-card">
          <div className="marks-summary-icon gold">
            <BookOpen size={22} />
          </div>
          <div>
            <span>Completed Credits</span>
            <h2>116</h2>
            <small>Credits earned</small>
          </div>
        </div>

        <div className="marks-summary-card">
          <div className="marks-summary-icon green">
            <Target size={22} />
          </div>
          <div>
            <span>Subjects Passed</span>
            <h2>30/30</h2>
            <small>All subjects cleared</small>
          </div>
        </div>

      </div>

      {/* Performance Overview */}
      <div className="marks-overview-grid">

        <section className="marks-panel performance-panel">
          <div className="marks-section-heading">
            <div>
              <h2>Academic Performance</h2>
              <p>Your semester-wise GPA progress</p>
            </div>
            <ChartNoAxesCombined size={22} />
          </div>

          <div className="semester-chart">
            {semesterResults.map((item) => (
              <div className="semester-chart-item" key={item.semester}>
                <div className="semester-chart-value">{item.gpa}</div>

                <div className="semester-bar-track">
                  <div
                    className="semester-bar"
                    style={{ height: `${item.gpa * 10}%` }}
                  />
                </div>

                <span>{item.semester.replace("Semester ", "Sem ")}</span>
              </div>
            ))}
          </div>

          <div className="chart-legend">
            <span className="legend-dot" />
            GPA out of 10
          </div>
        </section>

        <section className="marks-panel grade-panel">
          <div className="marks-section-heading">
            <div>
              <h2>Grade Distribution</h2>
              <p>Current semester subject grades</p>
            </div>
            <Award size={22} />
          </div>

          <div className="grade-list">
            {gradeDistribution.map((item) => (
              <div className="grade-row" key={item.grade}>
                <strong>{item.grade}</strong>
                <div className="grade-track">
                  <div
                    className="grade-fill"
                    style={{
                      width: `${(item.count / subjects.length) * 100}%`,
                    }}
                  />
                </div>
                <span>{item.count}</span>
              </div>
            ))}
          </div>

          <div className="grade-note">
            <CheckCircle size={17} />
            All displayed subjects are passed.
          </div>
        </section>

      </div>

      {/* Internal Assessment */}
      <section className="marks-panel internal-panel">
        <div className="marks-section-heading">
          <div>
            <h2>Internal Assessment</h2>
            <p>Test and assignment performance by subject</p>
          </div>
          <ClipboardList size={22} />
        </div>

        <div className="internal-cards">
          {subjects.map((subject) => (
            <div className="internal-card" key={subject.code}>
              <div className="internal-card-heading">
                <div>
                  <h3>{subject.name}</h3>
                  <span>{subject.code}</span>
                </div>
                <strong>{subject.internal}/25</strong>
              </div>

              <div className="internal-progress-track">
                <div
                  className="internal-progress-fill"
                  style={{ width: `${(subject.internal / 25) * 100}%` }}
                />
              </div>

              <div className="internal-breakdown">
                <span>Test 1: <strong>{subject.test1}/25</strong></span>
                <span>Test 2: <strong>{subject.test2}/25</strong></span>
                <span>Assignment: <strong>{subject.assignment}/10</strong></span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Subject-wise Results */}
      <section className="marks-panel subject-results-panel">
        <div className="marks-section-heading">
          <div>
            <h2>Subject-wise Results</h2>
            <p>Marks obtained in each subject</p>
          </div>
          <Award size={22} />
        </div>

        <div className="marks-table-controls">
          <div className="marks-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search subject or code..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>

          <div className="grade-filter">
            {["all", "O", "A+", "A"].map((grade) => (
              <button
                key={grade}
                className={selectedTab === grade ? "active" : ""}
                onClick={() => setSelectedTab(grade)}
              >
                {grade === "all" ? "All Grades" : grade}
              </button>
            ))}
          </div>
        </div>

        <div className="marks-table-wrapper">
          <table className="marks-table">
            <thead>
              <tr>
                <th>Subject</th>
                <th>Internal</th>
                <th>External</th>
                <th>Total</th>
                <th>Grade</th>
                <th>Performance</th>
              </tr>
            </thead>

            <tbody>
              {filteredSubjects.map((subject) => (
                <tr key={subject.code}>
                  <td>
                    <div className="subject-name-cell">
                      <strong>{subject.name}</strong>
                      <span>{subject.code}</span>
                    </div>
                  </td>
                  <td>{subject.internal}/25</td>
                  <td>{subject.external}/75</td>
                  <td><strong>{subject.total}/100</strong></td>
                  <td>
                    <span className="grade-badge">{subject.grade}</span>
                  </td>
                  <td>
                    <span className="performance-status">
                      {subject.status}
                    </span>
                  </td>
                </tr>
              ))}

              {filteredSubjects.length === 0 && (
                <tr>
                  <td colSpan="6" className="marks-empty">
                    No matching subjects found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="marks-table-note">
          <CheckCircle size={16} />
          Marks shown here are sample frontend data.
        </div>
      </section>

      {/* Semester History */}
      <section className="marks-panel semester-history-panel">
        <div className="marks-section-heading">
          <div>
            <h2>Semester Performance History</h2>
            <p>Your GPA and earned credits across semesters</p>
          </div>
          <TrendingUp size={22} />
        </div>

        <div className="semester-history-grid">
          {semesterResults.map((semester) => (
            <div className="semester-history-card" key={semester.semester}>
              <span>{semester.semester}</span>
              <h3>{semester.gpa.toFixed(2)}</h3>
              <small>GPA</small>
              <div className="semester-credit">
                {semester.credits} Credits
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Information Note */}
      <div className="marks-information">
        <CheckCircle size={19} />
        <div>
          <strong>Academic records</strong>
          <p>
            This page currently displays sample marks and grades for frontend
            development. Official results and downloadable mark statements
            will be connected after backend integration.
          </p>
        </div>
      </div>

    </div>
  );
}

export default MarksProgress;
