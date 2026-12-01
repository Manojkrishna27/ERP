
import { useState } from "react";

import {
  ClipboardCheck,
  
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  FileText,
  Send,
  Paperclip,
  Upload,
  X,
  BookOpen,
} from "lucide-react";

import "./AttendanceCorrection.css";

const subjects = [
  { code: "CS3491", name: "Computer Networks" },
  { code: "CS3492", name: "Database Management" },
  { code: "CS3493", name: "Operating Systems" },
  { code: "CS3494", name: "Software Engineering" },
  { code: "CS3495", name: "Artificial Intelligence" },
  { code: "CS3496", name: "Professional Elective" },
];

const initialRequests = [
  {
    id: 1,
    subject: "Computer Networks",
    code: "CS3491",
    date: "2026-11-20",
    issue: "Marked Absent",
    reason: "I attended the class, but I was marked absent by mistake.",
    documentName: "No document attached",
    appliedOn: "2026-11-21",
    status: "Approved",
  },
  {
    id: 2,
    subject: "Operating Systems",
    code: "CS3493",
    date: "2026-11-25",
    issue: "Attendance Missing",
    reason: "My attendance was not recorded for this class.",
    documentName: "No document attached",
    appliedOn: "2026-11-26",
    status: "Pending",
  },
];

function AttendanceCorrection() {
  const [requests, setRequests] = useState(initialRequests);

  const [formData, setFormData] = useState({
    subjectCode: "",
    date: "",
    issue: "Marked Absent",
    reason: "",
  });

  const [selectedDocument, setSelectedDocument] = useState(null);
  const [documentError, setDocumentError] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");

  const selectedSubject = subjects.find(
    (subject) => subject.code === formData.subjectCode
  );

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setMessage("");
  };

  const handleDocumentChange = (e) => {
    const file = e.target.files?.[0];

    setDocumentError("");

    if (!file) return;

    const allowedTypes = [
      "application/pdf",
      "image/jpeg",
      "image/png",
    ];

    if (!allowedTypes.includes(file.type)) {
      setDocumentError("Only PDF, JPG and PNG files are allowed.");
      e.target.value = "";
      setSelectedDocument(null);
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setDocumentError("File size must not exceed 5 MB.");
      e.target.value = "";
      setSelectedDocument(null);
      return;
    }

    setSelectedDocument(file);
  };

  const removeDocument = () => {
    setSelectedDocument(null);
    setDocumentError("");

    const fileInput = window.document.getElementById(
      "correction-document"
    );

    if (fileInput) {
      fileInput.value = "";
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setMessage("");

    if (!selectedSubject) {
      setMessageType("error");
      setMessage("Please select a subject.");
      return;
    }

    if (formData.date > new Date().toISOString().split("T")[0]) {
      setMessageType("error");
      setMessage("You cannot request correction for a future date.");
      return;
    }

    if (!formData.reason.trim()) {
      setMessageType("error");
      setMessage("Please explain the attendance issue.");
      return;
    }

    const newRequest = {
      id: Date.now(),
      subject: selectedSubject.name,
      code: selectedSubject.code,
      date: formData.date,
      issue: formData.issue,
      reason: formData.reason.trim(),
      documentName: selectedDocument
        ? selectedDocument.name
        : "No document attached",
      appliedOn: new Date().toISOString().split("T")[0],
      status: "Pending",
    };

    setRequests((prev) => [newRequest, ...prev]);

    setFormData({
      subjectCode: "",
      date: "",
      issue: "Marked Absent",
      reason: "",
    });

    setSelectedDocument(null);
    setDocumentError("");

    const fileInput = window.document.getElementById(
      "correction-document"
    );

    if (fileInput) {
      fileInput.value = "";
    }

    setMessageType("success");
    setMessage("Attendance correction request submitted successfully.");
  };

  const pendingCount = requests.filter(
    (item) => item.status === "Pending"
  ).length;

  const approvedCount = requests.filter(
    (item) => item.status === "Approved"
  ).length;

  const rejectedCount = requests.filter(
    (item) => item.status === "Rejected"
  ).length;

  const getStatusIcon = (status) => {
    if (status === "Approved") return <CheckCircle2 size={15} />;
    if (status === "Rejected") return <XCircle size={15} />;

    return <Clock size={15} />;
  };

  return (
    <div className="correction-page">

      {/* Header */}
      <div className="correction-header">
        <div>
          <span className="correction-eyebrow">
            ATTENDANCE MANAGEMENT
          </span>

          <h1>Attendance Correction</h1>

          <p>
            Report incorrect attendance entries and track your
            correction requests.
          </p>
        </div>

        <div className="correction-header-icon">
          <ClipboardCheck size={30} />
        </div>
      </div>

      {/* Summary Cards */}
      <div className="correction-stats">

        <div className="correction-stat-card">
          <div className="correction-stat-icon total">
            <FileText size={21} />
          </div>

          <div>
            <span>Total Requests</span>
            <h2>{requests.length}</h2>
          </div>
        </div>

        <div className="correction-stat-card">
          <div className="correction-stat-icon pending">
            <Clock size={21} />
          </div>

          <div>
            <span>Pending</span>
            <h2>{pendingCount}</h2>
          </div>
        </div>

        <div className="correction-stat-card">
          <div className="correction-stat-icon approved">
            <CheckCircle2 size={21} />
          </div>

          <div>
            <span>Approved</span>
            <h2>{approvedCount}</h2>
          </div>
        </div>

        <div className="correction-stat-card">
          <div className="correction-stat-icon rejected">
            <XCircle size={21} />
          </div>

          <div>
            <span>Rejected</span>
            <h2>{rejectedCount}</h2>
          </div>
        </div>

      </div>

      {/* Main Content */}
      <div className="correction-content-grid">

        {/* Correction Form */}
        <section className="correction-form-card">

          <div className="correction-section-heading">
            <div className="correction-section-icon">
              <FileText size={20} />
            </div>

            <div>
              <h2>Submit Correction Request</h2>
              <p>Provide the details of the incorrect attendance</p>
            </div>
          </div>

          <form onSubmit={handleSubmit}>

            {/* Subject */}
            <div className="correction-form-group">
              <label htmlFor="correction-subject">
                Select Subject
              </label>

              <select
                id="correction-subject"
                name="subjectCode"
                value={formData.subjectCode}
                onChange={handleChange}
                required
              >
                <option value="">Choose your subject</option>

                {subjects.map((subject) => (
                  <option
                    key={subject.code}
                    value={subject.code}
                  >
                    {subject.code} - {subject.name}
                  </option>
                ))}
              </select>
            </div>

            {selectedSubject && (
              <div className="correction-selected-subject">
                <BookOpen size={17} />

                <div>
                  <strong>{selectedSubject.name}</strong>
                  <span>{selectedSubject.code}</span>
                </div>
              </div>
            )}

            {/* Date */}
            <div className="correction-form-group">
              <label htmlFor="correction-date">
                Attendance Date
              </label>

              <input
                id="correction-date"
                type="date"
                name="date"
                value={formData.date}
                max={new Date().toISOString().split("T")[0]}
                onChange={handleChange}
                required
              />
            </div>

            {/* Issue */}
            <div className="correction-form-group">
              <label htmlFor="correction-issue">
                Type of Attendance Issue
              </label>

              <select
                id="correction-issue"
                name="issue"
                value={formData.issue}
                onChange={handleChange}
                required
              >
                <option>Marked Absent</option>
                <option>Attendance Missing</option>
                <option>Incorrect Entry</option>
              </select>
            </div>

            {/* Reason */}
            <div className="correction-form-group">
              <label htmlFor="correction-reason">
                Explanation
              </label>

              <textarea
                id="correction-reason"
                name="reason"
                value={formData.reason}
                onChange={handleChange}
                placeholder="Explain why your attendance record needs correction..."
                rows="4"
                maxLength="500"
                required
              />

              <small>
                {formData.reason.length}/500 characters
              </small>
            </div>

            {/* Supporting Document */}
            <div className="correction-form-group">

              <label>
                Supporting Proof
                <span className="correction-optional">
                  {" "} (Optional)
                </span>
              </label>

              <label
                htmlFor="correction-document"
                className="correction-upload-box"
              >
                <Upload size={25} />

                <strong>
                  Click to upload supporting proof
                </strong>

                <span>
                  PDF, JPG or PNG • Maximum 5 MB
                </span>
              </label>

              <input
                id="correction-document"
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={handleDocumentChange}
                hidden
              />

              {selectedDocument && (
                <div className="correction-selected-file">
                  <Paperclip size={18} />

                  <div className="correction-file-details">
                    <strong>{selectedDocument.name}</strong>

                    <span>
                      {(selectedDocument.size / 1024 / 1024).toFixed(2)} MB
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={removeDocument}
                    aria-label="Remove uploaded document"
                  >
                    <X size={18} />
                  </button>
                </div>
              )}

              {documentError && (
                <p className="correction-upload-error">
                  {documentError}
                </p>
              )}

            </div>

            {/* Message */}
            {message && (
              <div
                className={`correction-message ${messageType}`}
                role="status"
              >
                {messageType === "success" ? (
                  <CheckCircle2 size={17} />
                ) : (
                  <AlertCircle size={17} />
                )}

                {message}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              className="correction-submit-button"
            >
              <Send size={17} />
              Submit Correction Request
            </button>

          </form>

        </section>

        {/* Guidelines */}
        <section className="correction-guidelines-card">

          <div className="correction-section-heading">
            <div className="correction-section-icon">
              <AlertCircle size={20} />
            </div>

            <div>
              <h2>Correction Guidelines</h2>
              <p>Before submitting a request</p>
            </div>
          </div>

          <ul className="correction-guidelines">
            <li>
              Verify your attendance record before requesting correction.
            </li>

            <li>
              Select the correct subject and class date.
            </li>

            <li>
              Clearly explain the attendance issue.
            </li>

            <li>
              Upload supporting proof when available.
            </li>

            <li>
              Submit requests as soon as possible.
            </li>

            <li>
              Contact your faculty or department for assistance.
            </li>
          </ul>

          <div className="correction-info-note">
            <AlertCircle size={18} />

            <p>
              All correction requests are subject to verification
              and approval by authorized faculty or department staff.
            </p>
          </div>

        </section>

      </div>

      {/* Request History */}
      <section className="correction-history-card">

        <div className="correction-history-heading">
          <div>
            <h2>Correction Request History</h2>
            <p>Track the progress of your submitted requests</p>
          </div>

          <span>{requests.length} Requests</span>
        </div>

        <div className="correction-table-wrapper">

          <table className="correction-table">

            <thead>
              <tr>
                <th>Subject</th>
                <th>Subject Code</th>
                <th>Attendance Date</th>
                <th>Issue</th>
                <th>Applied On</th>
                <th>Supporting Proof</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>

              {requests.map((request) => (
                <tr key={request.id}>

                  <td className="correction-subject-cell">
                    {request.subject}
                  </td>

                  <td>{request.code}</td>

                  <td>{request.date}</td>

                  <td>{request.issue}</td>

                  <td>{request.appliedOn}</td>

                  <td>
                    <span className="correction-document-name">
                      <Paperclip size={14} />
                      {request.documentName}
                    </span>
                  </td>

                  <td>
                    <span
                      className={`correction-status ${request.status.toLowerCase()}`}
                    >
                      {getStatusIcon(request.status)}
                      {request.status}
                    </span>
                  </td>

                </tr>
              ))}

              {requests.length === 0 && (
                <tr>
                  <td colSpan="7" className="correction-empty">
                    No correction requests submitted yet.
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>

        <div className="correction-sample-note">
          <AlertCircle size={15} />

          Sample records are displayed for frontend demonstration.
          New requests are stored temporarily in React state.
        </div>

      </section>

    </div>
  );
}

export default AttendanceCorrection;
