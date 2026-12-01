
import { useState } from "react";
import {
  UserRound,
  IdCard,
  Bus,
  Building2,
  Library,
  MessageSquare,
  HeartPulse,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import "./Services.css";

const modules = [
  { id: "profile", title: "Profile & Contact", icon: UserRound },
  { id: "certificates", title: "ID Card & Certificates", icon: IdCard },
  { id: "transport", title: "Transport Services", icon: Bus },
  { id: "hostel", title: "Hostel Services", icon: Building2 },
  { id: "library", title: "Library Services", icon: Library },
  { id: "grievance", title: "Grievance & Support", icon: MessageSquare },
  { id: "medical", title: "Medical & Emergency", icon: HeartPulse },
];

function Services() {
  const [activeModule, setActiveModule] = useState("overview");
  const [certificateType, setCertificateType] = useState("Bonafide Certificate");
  const [certificateRequests, setCertificateRequests] = useState([]);
  const [complaint, setComplaint] = useState("");
  const [complaints, setComplaints] = useState([]);
  const [hostelComplaint, setHostelComplaint] = useState("");
  const [hostelComplaints, setHostelComplaints] = useState([]);
  const [renewedBooks, setRenewedBooks] = useState([]);

  const student = {
    name: "Arun Kumar",
    registerNumber: "2026CSE001",
    department: "Computer Science and Engineering",
    year: "III Year",
    email: "arunkumar@example.com",
    phone: "+91 98765 43210",
    address: "Chennai, Tamil Nadu",
  };

  const books = [
    { id: 1, title: "Computer Networks", author: "Andrew S. Tanenbaum", due: "05 Dec 2026", fine: 0 },
    { id: 2, title: "Database System Concepts", author: "Abraham Silberschatz", due: "28 Nov 2026", fine: 20 },
    { id: 3, title: "Operating System Concepts", author: "Abraham Silberschatz", due: "10 Dec 2026", fine: 0 },
  ];

  const openModule = (id) => setActiveModule(id);

  const goBack = () => setActiveModule("overview");

  const submitCertificate = (e) => {
    e.preventDefault();
    setCertificateRequests((previous) => [
      ...previous,
      {
        id: Date.now(),
        type: certificateType,
        status: "Submitted",
      },
    ]);
  };

  const submitComplaint = (e) => {
    e.preventDefault();
    if (!complaint.trim()) return;

    setComplaints((previous) => [
      ...previous,
      {
        id: Date.now(),
        message: complaint,
        status: "Submitted",
      },
    ]);
    setComplaint("");
  };

  const submitHostelComplaint = (e) => {
    e.preventDefault();
    if (!hostelComplaint.trim()) return;

    setHostelComplaints((previous) => [
      ...previous,
      {
        id: Date.now(),
        message: hostelComplaint,
        status: "Submitted",
      },
    ]);
    setHostelComplaint("");
  };

  const renderModule = () => {
    switch (activeModule) {
      case "profile":
        return (
          <div className="service-panel">
            <h2>Student Profile</h2>
            <div className="profile-header">
              <div className="profile-avatar">
                <UserRound size={36} />
              </div>
              <div>
                <h3>{student.name}</h3>
                <p>{student.registerNumber}</p>
              </div>
            </div>
            <div className="service-details-grid">
              <div><span>Department</span><strong>{student.department}</strong></div>
              <div><span>Academic Year</span><strong>{student.year}</strong></div>
              <div><span>Email Address</span><strong>{student.email}</strong></div>
              <div><span>Phone Number</span><strong>{student.phone}</strong></div>
              <div><span>Address</span><strong>{student.address}</strong></div>
            </div>
            <p className="service-note">Contact the college office to update your official profile details.</p>
          </div>
        );

      case "certificates":
        return (
          <div className="service-panel">
            <h2>ID Card & Certificate Requests</h2>
            <div className="service-info-card">
              <IdCard size={28} />
              <div>
                <h3>Student Identity Card</h3>
                <p>Register Number: {student.registerNumber}</p>
                <span className="status-badge approved">Active</span>
              </div>
            </div>
            <form className="service-form" onSubmit={submitCertificate}>
              <h3>Request a Certificate</h3>
              <label>Certificate Type</label>
              <select value={certificateType} onChange={(e) => setCertificateType(e.target.value)}>
                <option>Bonafide Certificate</option>
                <option>Course Completion Certificate</option>
                <option>Transfer Certificate</option>
                <option>Conduct Certificate</option>
                <option>Fee Receipt Copy</option>
              </select>
              <button type="submit">Submit Request</button>
            </form>
            <h3 className="service-subheading">Request History</h3>
            {certificateRequests.length === 0 ? (
              <p className="empty-message">No new certificate requests.</p>
            ) : (
              certificateRequests.map((request) => (
                <div className="service-list-item" key={request.id}>
                  <span>{request.type}</span>
                  <span className="status-badge pending">{request.status}</span>
                </div>
              ))
            )}
          </div>
        );

      case "transport":
        return (
          <div className="service-panel">
            <h2>Transport Services</h2>
            <div className="service-details-grid">
              <div><span>Transport Status</span><strong className="green-text">Active</strong></div>
              <div><span>Bus Number</span><strong>TN 01 AB 1234</strong></div>
              <div><span>Route</span><strong>Route 05 – Chennai</strong></div>
              <div><span>Pickup Stop</span><strong>Anna Nagar</strong></div>
              <div><span>Pickup Time</span><strong>7:30 AM</strong></div>
              <div><span>Transport Pass</span><strong>2026–2027</strong></div>
            </div>
            <p className="service-note">For route changes or transport pass issues, contact the transport office.</p>
          </div>
        );

      case "hostel":
        return (
          <div className="service-panel">
            <h2>Hostel Services</h2>
            <div className="service-details-grid">
              <div><span>Hostel Status</span><strong className="green-text">Allotted</strong></div>
              <div><span>Hostel Name</span><strong>Block A</strong></div>
              <div><span>Room Number</span><strong>A-204</strong></div>
              <div><span>Room Type</span><strong>Three Sharing</strong></div>
              <div><span>Mess</span><strong>Regular</strong></div>
            </div>
            <form className="service-form" onSubmit={submitHostelComplaint}>
              <h3>Submit Hostel Complaint</h3>
              <textarea
                value={hostelComplaint}
                onChange={(e) => setHostelComplaint(e.target.value)}
                placeholder="Describe your hostel issue..."
                required
              />
              <button type="submit">Submit Complaint</button>
            </form>
            <h3 className="service-subheading">Complaint History</h3>
            {hostelComplaints.length === 0 ? (
              <p className="empty-message">No hostel complaints submitted.</p>
            ) : (
              hostelComplaints.map((item) => (
                <div className="service-list-item" key={item.id}>
                  <span>{item.message}</span>
                  <span className="status-badge pending">{item.status}</span>
                </div>
              ))
            )}
          </div>
        );

      case "library":
        return (
          <div className="service-panel">
            <h2>Library Services</h2>
            <div className="service-summary">
              <div><strong>3</strong><span>Books Borrowed</span></div>
              <div><strong>1</strong><span>Overdue Book</span></div>
              <div><strong>₹20</strong><span>Outstanding Fine</span></div>
            </div>
            <h3 className="service-subheading">Borrowed Books</h3>
            {books.map((book) => (
              <div className="book-item" key={book.id}>
                <div>
                  <strong>{book.title}</strong>
                  <p>{book.author}</p>
                  <small>Due date: {book.due}</small>
                  {book.fine > 0 && <p className="red-text">Fine: ₹{book.fine}</p>}
                </div>
                <button
                  className="secondary-button"
                  disabled={renewedBooks.includes(book.id)}
                  onClick={() => setRenewedBooks((previous) => [...previous, book.id])}
                >
                  {renewedBooks.includes(book.id) ? "Renewal Requested" : "Request Renewal"}
                </button>
              </div>
            ))}
            <p className="service-note">Renewal requests are for demonstration only and require library approval.</p>
          </div>
        );

      case "grievance":
        return (
          <div className="service-panel">
            <h2>Grievance & Support</h2>
            <p className="service-description">Submit an issue or request support from the college administration.</p>
            <form className="service-form" onSubmit={submitComplaint}>
              <label>Describe Your Grievance</label>
              <textarea
                value={complaint}
                onChange={(e) => setComplaint(e.target.value)}
                placeholder="Explain your issue..."
                required
              />
              <button type="submit">Submit Grievance</button>
            </form>
            <h3 className="service-subheading">Grievance Tracking</h3>
            {complaints.length === 0 ? (
              <p className="empty-message">No grievance requests submitted.</p>
            ) : (
              complaints.map((item) => (
                <div className="service-list-item" key={item.id}>
                  <span>{item.message}</span>
                  <span className="status-badge pending">{item.status}</span>
                </div>
              ))
            )}
          </div>
        );

      case "medical":
        return (
          <div className="service-panel">
            <h2>Medical & Emergency Information</h2>
            <div className="service-info-card">
              <HeartPulse size={28} />
              <div>
                <h3>College Medical Centre</h3>
                <p>Contact the college office for medical assistance.</p>
              </div>
            </div>
            <h3 className="service-subheading">Emergency Contact</h3>
            <div className="service-details-grid">
              <div><span>Contact Person</span><strong>Parent / Guardian</strong></div>
              <div><span>Relationship</span><strong>Parent</strong></div>
              <div><span>Phone Number</span><strong>+91 98765 00000</strong></div>
              <div><span>Emergency Service</span><strong>College Office</strong></div>
            </div>
            <p className="service-note">These are sample details. Actual emergency information should be maintained securely and updated by the student.</p>
          </div>
        );

      default:
        return (
          <>
            <div className="services-welcome">
              <h2>Welcome to Student Services</h2>
              <p>Access your profile, certificates, transport, hostel, library and support services.</p>
            </div>
            <div className="services-grid">
              {modules.map((module) => {
                const Icon = module.icon;
                return (
                  <button
                    className="service-module-card"
                    key={module.id}
                    onClick={() => openModule(module.id)}
                  >
                    <span className="service-icon"><Icon size={27} /></span>
                    <strong>{module.title}</strong>
                    <span className="module-open">Open Module <ArrowRight size={15} /></span>
                  </button>
                );
              })}
            </div>
          </>
        );
    }
  };

  const activeTitle = modules.find((module) => module.id === activeModule)?.title;

  return (
    <div className="services-page">
      <div className="services-heading">
        <div>
          <p className="services-breadcrumb">STUDENT PORTAL / SERVICES</p>
          <h1>Student Services</h1>
          <p>Manage your student services and support requests.</p>
        </div>
      </div>

      {activeModule !== "overview" && (
        <button className="service-back-button" onClick={goBack}>
          <ArrowLeft size={17} /> Back to Services
        </button>
      )}

      {activeTitle && <h2 className="active-service-title">{activeTitle}</h2>}
      {renderModule()}
    </div>
  );
}

export default Services;
