
import { useState } from "react";
import {
  GraduationCap,
  Award,
  FileText,
  Clock,
  CheckCircle,
  XCircle,
  Send,
  IndianRupee,
} from "lucide-react";
import "./Scholarships.css";

const initialApplications = [
  {
    id: "SCH2026-001",
    name: "Merit Scholarship",
    amount: 15000,
    date: "10 Nov 2026",
    status: "Approved",
  },
  {
    id: "SCH2026-002",
    name: "Government Scholarship",
    amount: 20000,
    date: "18 Nov 2026",
    status: "Under Review",
  },
  {
    id: "SCH2026-003",
    name: "Fee Concession",
    amount: 10000,
    date: "20 Oct 2026",
    status: "Rejected",
  },
];

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

function Scholarships() {
  const [applications, setApplications] = useState(initialApplications);

  const [form, setForm] = useState({
    scholarship: "",
    reason: "",
    academicYear: "2026-2027",
  });

  const [document, setDocument] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.scholarship || !form.reason.trim()) {
      alert("Please complete all required fields.");
      return;
    }

    const newApplication = {
      id: `SCH2026-${String(applications.length + 1).padStart(3, "0")}`,
      name: form.scholarship,
      amount: 0,
      date: new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      status: "Submitted",
    };

    setApplications((previous) => [newApplication, ...previous]);

    setForm({
      scholarship: "",
      reason: "",
      academicYear: "2026-2027",
    });

    setDocument(null);

    const fileInput = window.document.getElementById("scholarshipDocument");
    if (fileInput) fileInput.value = "";

    alert("Scholarship application submitted successfully!");
  };

  const getStatusIcon = (status) => {
    if (status === "Approved") return <CheckCircle size={15} />;
    if (status === "Rejected") return <XCircle size={15} />;
    return <Clock size={15} />;
  };

  return (
    <div className="scholarships-page">
      <div className="scholarship-heading">
        <div>
          <h2>Scholarships & Concessions</h2>
          <p>Explore financial assistance and track your applications.</p>
        </div>
        <GraduationCap size={35} />
      </div>

      <div className="scholarship-summary">
        <div className="scholarship-summary-card">
          <span><Award /></span>
          <p>Approved Benefits</p>
          <h3>{formatCurrency(15000)}</h3>
        </div>

        <div className="scholarship-summary-card">
          <span><Clock /></span>
          <p>Under Review</p>
          <h3>
            {applications.filter((item) => item.status === "Under Review").length}
          </h3>
        </div>

        <div className="scholarship-summary-card">
          <span><FileText /></span>
          <p>Total Applications</p>
          <h3>{applications.length}</h3>
        </div>
      </div>

      <div className="scholarship-content-grid">
        <div className="scholarship-available-card">
          <div className="scholarship-card-heading">
            <h3>Available Financial Assistance</h3>
            <Award size={22} />
          </div>

          <div className="scholarship-option">
            <span className="scholarship-option-icon"><GraduationCap /></span>
            <div>
              <h4>Merit Scholarship</h4>
              <p>For students with strong academic performance.</p>
              <small>Eligibility: Academic merit as per college rules</small>
            </div>
          </div>

          <div className="scholarship-option">
            <span className="scholarship-option-icon"><IndianRupee /></span>
            <div>
              <h4>Government Scholarship</h4>
              <p>Financial assistance under applicable government schemes.</p>
              <small>Eligibility: Subject to scheme requirements</small>
            </div>
          </div>

          <div className="scholarship-option">
            <span className="scholarship-option-icon"><Award /></span>
            <div>
              <h4>Fee Concession</h4>
              <p>Possible fee relief based on approved college policies.</p>
              <small>Eligibility: Subject to institutional approval</small>
            </div>
          </div>
        </div>

        <div className="scholarship-form-card">
          <h3>Apply for Scholarship</h3>
          <p>Submit your financial assistance request.</p>

          <form onSubmit={handleSubmit}>
            <div className="scholarship-field">
              <label>Scholarship Category *</label>
              <select
                value={form.scholarship}
                onChange={(e) =>
                  setForm({ ...form, scholarship: e.target.value })
                }
                required
              >
                <option value="">Select scholarship</option>
                <option>Merit Scholarship</option>
                <option>Government Scholarship</option>
                <option>Fee Concession</option>
                <option>Other Financial Assistance</option>
              </select>
            </div>

            <div className="scholarship-field">
              <label>Academic Year</label>
              <select
                value={form.academicYear}
                onChange={(e) =>
                  setForm({ ...form, academicYear: e.target.value })
                }
              >
                <option>2026-2027</option>
                <option>2025-2026</option>
              </select>
            </div>

            <div className="scholarship-field">
              <label>Reason for Application *</label>
              <textarea
                value={form.reason}
                onChange={(e) =>
                  setForm({ ...form, reason: e.target.value })
                }
                placeholder="Explain why you are applying..."
                rows="4"
                required
              />
            </div>

            <div className="scholarship-field">
              <label>Supporting Document (Optional)</label>
              <input
                id="scholarshipDocument"
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={(e) => {
                  const selected = e.target.files?.[0];

                  if (selected && selected.size > 5 * 1024 * 1024) {
                    alert("File size must be 5 MB or less.");
                    e.target.value = "";
                    setDocument(null);
                    return;
                  }

                  setDocument(selected || null);
                }}
              />
              <small>PDF, JPG or PNG. Maximum size: 5 MB.</small>
              {document && (
                <small className="selected-scholarship-file">
                  Selected: {document.name}
                </small>
              )}
            </div>

            <button type="submit" className="scholarship-submit-btn">
              <Send size={16} /> Submit Application
            </button>
          </form>
        </div>
      </div>

      <div className="scholarship-history-card">
        <div className="scholarship-card-heading">
          <div>
            <h3>Application History</h3>
            <p>Track your submitted scholarship and concession requests.</p>
          </div>
          <FileText size={22} />
        </div>

        <div className="scholarship-table-wrapper">
          <table className="scholarship-table">
            <thead>
              <tr>
                <th>Application ID</th>
                <th>Scholarship</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {applications.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td>{item.name}</td>
                  <td>{item.date}</td>
                  <td>
                    {item.amount ? formatCurrency(item.amount) : "Pending"}
                  </td>
                  <td>
                    <span
                      className={`scholarship-status ${item.status
                        .toLowerCase()
                        .replaceAll(" ", "-")}`}
                    >
                      {getStatusIcon(item.status)}
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="scholarship-refund-note">
        <IndianRupee size={22} />
        <div>
          <strong>Refund and Concession Information</strong>
          <p>
            Approved scholarships, concessions and refunds will be reflected
            in your fee account after verification by the college accounts
            department.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Scholarships;
