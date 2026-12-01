
import { useMemo, useState } from "react";

import {
  ClipboardList,
  Clock,
  CheckCircle2,
  AlertCircle,
  Search,
  CalendarDays,
  BookOpen,
  FileText,
  Upload,
  Download,
  X,
  Eye,
  Paperclip,
  GraduationCap,
} from "lucide-react";

import "./Assignments.css";

// Sample assignment data
const initialAssignments = [
  {
    id: 1,
    title: "OSI Model Explanation",
    subject: "Computer Networks",
    code: "CS3491",
    faculty: "Dr. Kumar",
    description:
      "Explain all seven layers of the OSI reference model with a neat diagram and suitable examples.",
    instructions: [
      "Explain the purpose of each OSI layer.",
      "Draw and label the OSI architecture.",
      "Provide at least two examples.",
      "Submit your work as a PDF.",
    ],
    assignedDate: "20 Nov 2026",
    dueDate: "02 Dec 2026",
    status: "Pending",
    priority: "High",
    attachment: "Assignment_Instructions.pdf",
  },
  {
    id: 2,
    title: "SQL Queries and Joins",
    subject: "Database Management",
    code: "CS3492",
    faculty: "Prof. Priya",
    description:
      "Write SQL queries using different types of joins and demonstrate their output.",
    instructions: [
      "Write five SQL queries using joins.",
      "Include sample database tables.",
      "Show the expected query output.",
      "Submit your work as a PDF.",
    ],
    assignedDate: "18 Nov 2026",
    dueDate: "04 Dec 2026",
    status: "Pending",
    priority: "Medium",
    attachment: "SQL_Assignment.pdf",
  },
  {
    id: 3,
    title: "Process Scheduling Algorithms",
    subject: "Operating Systems",
    code: "CS3493",
    faculty: "Dr. Ravi",
    description:
      "Explain CPU scheduling algorithms with suitable examples and calculations.",
    instructions: [
      "Explain FCFS scheduling.",
      "Explain SJF and Round Robin scheduling.",
      "Calculate waiting and turnaround time.",
      "Submit your work as a PDF.",
    ],
    assignedDate: "15 Nov 2026",
    dueDate: "25 Nov 2026",
    status: "Late",
    priority: "High",
    attachment: "Scheduling_Questions.pdf",
  },
  {
    id: 4,
    title: "Software Development Life Cycle",
    subject: "Software Engineering",
    code: "CS3494",
    faculty: "Prof. Divya",
    description:
      "Describe the different phases of the Software Development Life Cycle.",
    instructions: [
      "Explain the SDLC phases.",
      "Draw the SDLC process diagram.",
      "Compare two development models.",
    ],
    assignedDate: "22 Nov 2026",
    dueDate: "10 Dec 2026",
    status: "Submitted",
    priority: "Low",
    attachment: "SDLC_Assignment.pdf",
    submittedFile: "SDLC_Student_Submission.pdf",
  },
];

function Assignments() {
  const [assignments, setAssignments] = useState(initialAssignments);
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [feedback, setFeedback] = useState("");

  const filters = ["All", "Pending", "Submitted", "Late"];

  const counts = {
    All: assignments.length,
    Pending: assignments.filter((item) => item.status === "Pending").length,
    Submitted: assignments.filter((item) => item.status === "Submitted").length,
    Late: assignments.filter((item) => item.status === "Late").length,
  };

  const filteredAssignments = useMemo(() => {
    return assignments.filter((assignment) => {
      const matchesFilter =
        activeFilter === "All" || assignment.status === activeFilter;

      const matchesSearch =
        assignment.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        assignment.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
        assignment.code.toLowerCase().includes(searchTerm.toLowerCase());

      return matchesFilter && matchesSearch;
    });
  }, [assignments, activeFilter, searchTerm]);

  const openAssignment = (assignment) => {
    setSelectedAssignment(assignment);
    setSelectedFile(null);
    setFeedback("");
  };

  const closeAssignment = () => {
    setSelectedAssignment(null);
    setSelectedFile(null);
    setFeedback("");
  };

  const handleSubmission = () => {
    if (!selectedFile) {
      setFeedback("Please select a file before submitting.");
      return;
    }

    const updatedAssignments = assignments.map((assignment) =>
      assignment.id === selectedAssignment.id
        ? {
            ...assignment,
            status: "Submitted",
            submittedFile: selectedFile.name,
          }
        : assignment
    );

    setAssignments(updatedAssignments);

    setSelectedAssignment({
      ...selectedAssignment,
      status: "Submitted",
      submittedFile: selectedFile.name,
    });

    setSelectedFile(null);
    setFeedback(
      "Sample submission recorded in this browser session. It has not been uploaded to a server."
    );
  };

  const getStatusIcon = (status) => {
    if (status === "Submitted") return CheckCircle2;
    if (status === "Late") return AlertCircle;
    return Clock;
  };

  return (
    <div className="assignments-page">

      {/* Header */}
      <section className="assignments-header">
        <div>
          <span className="assignments-eyebrow">
            STUDENT PORTAL / ACADEMICS / ASSIGNMENTS
          </span>

          <h1>Assignments</h1>

          <p>
            View assignment instructions, deadlines and submission progress.
          </p>
        </div>

        <div className="assignments-header-icon">
          <ClipboardList size={30} />
        </div>
      </section>

      {/* Summary Cards */}
      <section className="assignment-summary">

        <div className="assignment-summary-card">
          <div className="assignment-summary-icon blue">
            <ClipboardList size={22} />
          </div>
          <div>
            <span>Total Assignments</span>
            <h2>{counts.All}</h2>
          </div>
        </div>

        <div className="assignment-summary-card">
          <div className="assignment-summary-icon orange">
            <Clock size={22} />
          </div>
          <div>
            <span>Pending</span>
            <h2>{counts.Pending}</h2>
          </div>
        </div>

        <div className="assignment-summary-card">
          <div className="assignment-summary-icon green">
            <CheckCircle2 size={22} />
          </div>
          <div>
            <span>Submitted</span>
            <h2>{counts.Submitted}</h2>
          </div>
        </div>

        <div className="assignment-summary-card">
          <div className="assignment-summary-icon red">
            <AlertCircle size={22} />
          </div>
          <div>
            <span>Late / Overdue</span>
            <h2>{counts.Late}</h2>
          </div>
        </div>

      </section>

      {/* Assignment List */}
      <section className="assignments-panel">

        <div className="assignments-panel-heading">
          <div>
            <h2>My Assignments</h2>
            <p>Track and manage your academic submissions.</p>
          </div>
        </div>

        {/* Search */}
        <div className="assignment-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search by assignment, subject or code..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </div>

        {/* Filters */}
        <div className="assignment-filters">
          {filters.map((filter) => (
            <button
              key={filter}
              className={activeFilter === filter ? "active" : ""}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
              <span>{counts[filter]}</span>
            </button>
          ))}
        </div>

        {/* Assignment Cards */}
        <div className="assignment-list">

          {filteredAssignments.length > 0 ? (
            filteredAssignments.map((assignment) => {
              const StatusIcon = getStatusIcon(assignment.status);

              return (
                <div className="assignment-card" key={assignment.id}>

                  <div className="assignment-card-main">

                    <div className="assignment-file-icon">
                      <FileText size={23} />
                    </div>

                    <div className="assignment-card-info">
                      <h3>{assignment.title}</h3>

                      <span className="assignment-subject">
                        <BookOpen size={14} />
                        {assignment.subject} ({assignment.code})
                      </span>

                      <span className="assignment-faculty">
                        Assigned by {assignment.faculty}
                      </span>
                    </div>

                    <div className={`assignment-status ${assignment.status.toLowerCase()}`}>
                      <StatusIcon size={14} />
                      {assignment.status}
                    </div>

                  </div>

                  <div className="assignment-card-footer">

                    <div className="assignment-due-date">
                      <CalendarDays size={15} />
                      <span>Due: {assignment.dueDate}</span>
                    </div>

                    <div className={`assignment-priority ${assignment.priority.toLowerCase()}`}>
                      {assignment.priority} Priority
                    </div>

                    <button
                      className="assignment-view-button"
                      onClick={() => openAssignment(assignment)}
                    >
                      <Eye size={15} />
                      View Details
                    </button>

                  </div>

                </div>
              );
            })
          ) : (
            <div className="assignment-empty">
              <ClipboardList size={38} />
              <h3>No assignments found</h3>
              <p>Try changing your search or status filter.</p>
            </div>
          )}

        </div>

      </section>

      {/* Assignment Details Modal */}
      {selectedAssignment && (
        <div
          className="assignment-modal-overlay"
          onClick={closeAssignment}
        >
          <div
            className="assignment-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="assignment-modal-title"
            onClick={(event) => event.stopPropagation()}
          >

            <div className="assignment-modal-header">
              <div>
                <span>ASSIGNMENT DETAILS</span>
                <h2 id="assignment-modal-title">
                  {selectedAssignment.title}
                </h2>
              </div>

              <button
                className="assignment-close-button"
                onClick={closeAssignment}
                aria-label="Close assignment details"
              >
                <X size={20} />
              </button>
            </div>

            <div className="assignment-modal-content">

              <div className="assignment-detail-status">
                <span className={`assignment-status ${selectedAssignment.status.toLowerCase()}`}>
                  {selectedAssignment.status}
                </span>

                <span className="assignment-priority">
                  {selectedAssignment.priority} Priority
                </span>
              </div>

              <div className="assignment-detail-grid">
                <div>
                  <span>Subject</span>
                  <strong>{selectedAssignment.subject}</strong>
                </div>

                <div>
                  <span>Subject Code</span>
                  <strong>{selectedAssignment.code}</strong>
                </div>

                <div>
                  <span>Assigned Date</span>
                  <strong>{selectedAssignment.assignedDate}</strong>
                </div>

                <div>
                  <span>Due Date</span>
                  <strong>{selectedAssignment.dueDate}</strong>
                </div>

                <div>
                  <span>Faculty</span>
                  <strong>{selectedAssignment.faculty}</strong>
                </div>
              </div>

              <div className="assignment-description">
                <h3>Assignment Description</h3>
                <p>{selectedAssignment.description}</p>
              </div>

              <div className="assignment-instructions">
                <h3>Instructions</h3>

                {selectedAssignment.instructions.map((instruction, index) => (
                  <div className="assignment-instruction" key={index}>
                    <span>{index + 1}</span>
                    <p>{instruction}</p>
                  </div>
                ))}
              </div>

              <div className="assignment-attachment">
                <div className="attachment-icon">
                  <Paperclip size={18} />
                </div>

                <div>
                  <strong>{selectedAssignment.attachment}</strong>
                  <span>Sample attachment reference</span>
                </div>

                <Download size={17} />
              </div>

              {/* Submission */}
              <div className="assignment-submission">
                <h3>Submit Your Assignment</h3>

                {selectedAssignment.status === "Submitted" ? (
                  <div className="submitted-file">
                    <CheckCircle2 size={19} />
                    <div>
                      <strong>Submission recorded</strong>
                      <span>
                        {selectedAssignment.submittedFile || "Sample file"}
                      </span>
                    </div>
                  </div>
                ) : (
                  <>
                    <label className="assignment-upload-area">
                      <Upload size={25} />
                      <strong>
                        {selectedFile
                          ? selectedFile.name
                          : "Choose your assignment file"}
                      </strong>
                      <span>PDF, DOC or DOCX · Maximum 10 MB</span>

                      <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={(event) => {
                          const file = event.target.files?.[0];

                          if (!file) return;

                          if (file.size > 10 * 1024 * 1024) {
                            setSelectedFile(null);
                            setFeedback("File size must be 10 MB or less.");
                            event.target.value = "";
                            return;
                          }

                          setSelectedFile(file);
                          setFeedback("");
                        }}
                      />
                    </label>

                    {feedback && (
                      <p className="assignment-feedback">{feedback}</p>
                    )}

                    <button
                      className="assignment-submit-button"
                      onClick={handleSubmission}
                    >
                      <Upload size={16} />
                      Submit Assignment
                    </button>
                  </>
                )}

                {selectedAssignment.status === "Submitted" && feedback && (
                  <p className="assignment-feedback success">
                    {feedback}
                  </p>
                )}

                <p className="assignment-demo-note">
                  Demo only: submission status is stored in this browser
                  session. No file is uploaded to the college server.
                </p>
              </div>

            </div>

            <button
              className="assignment-modal-done"
              onClick={closeAssignment}
            >
              Close
            </button>

          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="assignments-footer">
        <GraduationCap size={16} />
        <span>
          Sri Venkateswara Engineering College · Assignment Management
        </span>
      </footer>

    </div>
  );
}

export default Assignments;
