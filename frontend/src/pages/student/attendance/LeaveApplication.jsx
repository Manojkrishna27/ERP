
import { useState } from "react";

import {
  CalendarDays,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  FileText,
  Send,
  ClipboardList,
  Paperclip,
  Upload,
  X,
} from "lucide-react";

import "./LeaveApplication.css";

const initialRequests = [
  {
    id: 1,
    type: "Medical Leave",
    from: "2026-11-20",
    to: "2026-11-21",
    reason: "Fever and doctor's consultation",
    documentName: "Medical_Certificate.pdf",
    appliedOn: "2026-11-19",
    status: "Approved",
  },
  {
    id: 2,
    type: "Personal Leave",
    from: "2026-11-27",
    to: "2026-11-27",
    reason: "Personal family work",
    documentName: "No document attached",
    appliedOn: "2026-11-26",
    status: "Pending",
  },
];

function LeaveApplication() {
  const [requests, setRequests] = useState(initialRequests);

  const [formData, setFormData] = useState({
    type: "Medical Leave",
    from: "",
    to: "",
    reason: "",
  });

  const [selectedDocument, setSelectedDocument] = useState(null);
  const [documentError, setDocumentError] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setMessage("");
  };

  // Document upload validation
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

  // Remove selected document
  const removeDocument = () => {
    setSelectedDocument(null);
    setDocumentError("");

    const fileInput = window.document.getElementById("leave-document");

    if (fileInput) {
      fileInput.value = "";
    }
  };

  // Submit leave application
  const handleSubmit = (e) => {
    e.preventDefault();

    setMessage("");

    if (formData.to < formData.from) {
      setMessageType("error");
      setMessage("End date cannot be earlier than start date.");
      return;
    }

    if (!formData.reason.trim()) {
      setMessageType("error");
      setMessage("Please enter a reason for leave.");
      return;
    }

    const newRequest = {
      id: Date.now(),
      type: formData.type,
      from: formData.from,
      to: formData.to,
      reason: formData.reason.trim(),
      documentName: selectedDocument
        ? selectedDocument.name
        : "No document attached",
      appliedOn: new Date().toISOString().split("T")[0],
      status: "Pending",
    };

    setRequests((prev) => [newRequest, ...prev]);

    setFormData({
      type: "Medical Leave",
      from: "",
      to: "",
      reason: "",
    });

    setSelectedDocument(null);
    setDocumentError("");

    const fileInput = window.document.getElementById("leave-document");

    if (fileInput) {
      fileInput.value = "";
    }

    setMessageType("success");
    setMessage("Leave application submitted successfully.");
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
    if (status === "Approved") return <CheckCircle2 size={16} />;
    if (status === "Rejected") return <XCircle size={16} />;

    return <Clock size={16} />;
  };

  return (
    <div className="leave-page">

      {/* Header */}
      <div className="leave-header">
        <div>
          <span className="leave-eyebrow">
            ATTENDANCE MANAGEMENT
          </span>

          <h1>Leave Application</h1>

          <p>
            Apply for leave, upload supporting documents and track
            your application status.
          </p>
        </div>

        <div className="leave-header-icon">
          <CalendarDays size={30} />
        </div>
      </div>

      {/* Summary Cards */}
      <div className="leave-stats">

        <div className="leave-stat-card">
          <div className="leave-stat-icon total">
            <ClipboardList size={21} />
          </div>

          <div>
            <span>Total Applications</span>
            <h2>{requests.length}</h2>
          </div>
        </div>

        <div className="leave-stat-card">
          <div className="leave-stat-icon pending">
            <Clock size={21} />
          </div>

          <div>
            <span>Pending</span>
            <h2>{pendingCount}</h2>
          </div>
        </div>

        <div className="leave-stat-card">
          <div className="leave-stat-icon approved">
            <CheckCircle2 size={21} />
          </div>

          <div>
            <span>Approved</span>
            <h2>{approvedCount}</h2>
          </div>
        </div>

        <div className="leave-stat-card">
          <div className="leave-stat-icon rejected">
            <XCircle size={21} />
          </div>

          <div>
            <span>Rejected</span>
            <h2>{rejectedCount}</h2>
          </div>
        </div>

      </div>

      {/* Form and Guidelines */}
      <div className="leave-content-grid">

        {/* Leave Form */}
        <section className="leave-form-card">

          <div className="leave-section-heading">
            <div className="leave-section-icon">
              <FileText size={20} />
            </div>

            <div>
              <h2>Apply for Leave</h2>
              <p>Fill in your leave application details</p>
            </div>
          </div>

          <form onSubmit={handleSubmit}>

            {/* Leave Type */}
            <div className="leave-form-group">
              <label htmlFor="leave-type">
                Leave Type
              </label>

              <select
                id="leave-type"
                name="type"
                value={formData.type}
                onChange={handleChange}
                required
              >
                <option>Medical Leave</option>
                <option>Personal Leave</option>
                <option>On Duty</option>
                <option>Emergency Leave</option>
                <option>Other</option>
              </select>
            </div>

            {/* Dates */}
            <div className="leave-date-row">

              <div className="leave-form-group">
                <label htmlFor="leave-from">
                  From Date
                </label>

                <input
                  id="leave-from"
                  type="date"
                  name="from"
                  value={formData.from}
                  min={new Date().toISOString().split("T")[0]}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="leave-form-group">
                <label htmlFor="leave-to">
                  To Date
                </label>

                <input
                  id="leave-to"
                  type="date"
                  name="to"
                  value={formData.to}
                  min={formData.from || new Date().toISOString().split("T")[0]}
                  onChange={handleChange}
                  required
                />
              </div>

            </div>

            {/* Reason */}
            <div className="leave-form-group">
              <label htmlFor="leave-reason">
                Reason for Leave
              </label>

              <textarea
                id="leave-reason"
                name="reason"
                value={formData.reason}
                onChange={handleChange}
                placeholder="Explain why you need leave..."
                rows="4"
                maxLength="500"
                required
              />

              <small>
                {formData.reason.length}/500 characters
              </small>
            </div>

            {/* Document Upload */}
            <div className="leave-form-group">

              <label>
                Supporting Document
                <span className="optional-label"> (Optional)</span>
              </label>

              <label
                htmlFor="leave-document"
                className="leave-upload-box"
              >
                <Upload size={25} />

                <strong>
                  Click to upload supporting document
                </strong>

                <span>
                  PDF, JPG or PNG • Maximum 5 MB
                </span>
              </label>

              <input
                id="leave-document"
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={handleDocumentChange}
                hidden
              />

              {selectedDocument && (
                <div className="leave-selected-file">
                  <Paperclip size={18} />

                  <div className="leave-file-details">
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
                <p className="leave-upload-error">
                  {documentError}
                </p>
              )}

            </div>

            {/* Form Message */}
            {message && (
              <div
                className={`leave-message ${messageType}`}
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
              className="leave-submit-button"
            >
              <Send size={17} />
              Submit Application
            </button>

          </form>
        </section>

        {/* Guidelines */}
        <section className="leave-guidelines-card">

          <div className="leave-section-heading">
            <div className="leave-section-icon">
              <AlertCircle size={20} />
            </div>

            <div>
              <h2>Leave Guidelines</h2>
              <p>Important information</p>
            </div>
          </div>

          <ul className="leave-guidelines">
            <li>
              Submit leave applications as early as possible.
            </li>

            <li>
              Provide a valid reason for your absence.
            </li>

            <li>
              Upload supporting documents when required.
            </li>

            <li>
              Medical leave may require a medical certificate.
            </li>

            <li>
              Check your application status regularly.
            </li>

            <li>
              Leave is subject to approval by authorized staff.
            </li>
          </ul>

          <div className="leave-info-note">
            <AlertCircle size={18} />

            <p>
              Submitting an application does not mean your
              leave has been approved.
            </p>
          </div>

        </section>

      </div>

      {/* Application History */}
      <section className="leave-history-card">

        <div className="leave-history-heading">
          <div>
            <h2>Leave Application History</h2>
            <p>Track your submitted leave requests</p>
          </div>

          <span>
            {requests.length} Applications
          </span>
        </div>

        <div className="leave-table-wrapper">

          <table className="leave-table">

            <thead>
              <tr>
                <th>Leave Type</th>
                <th>From</th>
                <th>To</th>
                <th>Applied On</th>
                <th>Reason</th>
                <th>Document</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>

              {requests.map((request) => (
                <tr key={request.id}>

                  <td className="leave-type-cell">
                    {request.type}
                  </td>

                  <td>{request.from}</td>

                  <td>{request.to}</td>

                  <td>{request.appliedOn}</td>

                  <td>{request.reason}</td>

                  <td>
                    <span className="leave-document-name">
                      <Paperclip size={14} />
                      {request.documentName}
                    </span>
                  </td>

                  <td>
                    <span
                      className={`leave-status ${request.status.toLowerCase()}`}
                    >
                      {getStatusIcon(request.status)}
                      {request.status}
                    </span>
                  </td>

                </tr>
              ))}

              {requests.length === 0 && (
                <tr>
                  <td colSpan="7" className="leave-empty">
                    No leave applications submitted yet.
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>

        <div className="leave-sample-note">
          <AlertCircle size={15} />

          Sample records are displayed for frontend demonstration.
          New applications are stored temporarily in React state.
        </div>

      </section>

    </div>
  );
}

export default LeaveApplication;
