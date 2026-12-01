
import {
  CalendarDays,
  ClipboardCheck,
  Wallet,
  BookOpen,
  Clock,
  Bell,
  ArrowRight,
  MapPin,
  FileText,
  AlertCircle,
  GraduationCap,
} from "lucide-react";

import "./Dashboard.css";

const stats = [
  {
    title: "Overall Attendance",
    value: "87.5%",
    subtitle: "Good attendance",
    icon: ClipboardCheck,
    color: "blue",
  },
  {
    title: "Total Subjects",
    value: "06",
    subtitle: "Current semester",
    icon: BookOpen,
    color: "purple",
  },
  {
    title: "Assignments",
    value: "04",
    subtitle: "2 pending submissions",
    icon: FileText,
    color: "orange",
  },
  {
    title: "Pending Fees",
    value: "₹12,500",
    subtitle: "Due: 15 December 2026",
    icon: Wallet,
    color: "green",
  },
];

const timetable = [
  { time: "09:00 - 10:00", subject: "Computer Networks", code: "CS3491", room: "Room 301", status: "Completed" },
  { time: "10:00 - 11:00", subject: "Database Management", code: "CS3492", room: "Room 302", status: "Ongoing" },
  { time: "11:15 - 12:15", subject: "Operating Systems", code: "CS3493", room: "Lab 2", status: "Upcoming" },
  { time: "01:15 - 02:15", subject: "Software Engineering", code: "CS3494", room: "Room 305", status: "Upcoming" },
];

const announcements = [
  {
    title: "Internal Assessment Examination",
    description: "The upcoming internal assessment timetable has been published.",
    date: "28 Nov 2026",
    type: "Important",
  },
  {
    title: "Technical Symposium",
    description: "Register for the department technical symposium.",
    date: "27 Nov 2026",
    type: "Event",
  },
  {
    title: "Library Book Return",
    description: "Students are requested to return overdue library books.",
    date: "26 Nov 2026",
    type: "Notice",
  },
];

const upcomingEvents = [
  { title: "Database Assignment", date: "02 Dec 2026", category: "Assignment" },
  { title: "Internal Assessment", date: "05 Dec 2026", category: "Examination" },
  { title: "Technical Symposium", date: "10 Dec 2026", category: "Event" },
];

function Dashboard() {
  return (
    <div className="dashboard-page">

      {/* Welcome Header */}
      <section className="dashboard-welcome">
        <div>
          <span className="welcome-label">STUDENT PORTAL</span>
          <h1>Welcome back, Student! <span>👋</span></h1>
          <p>Here's what's happening with your academics today.</p>
        </div>

        <div className="welcome-date">
          <CalendarDays size={18} />
          <span>Sunday, 29 November 2026</span>
        </div>
      </section>

      {/* Student Information */}
      <section className="student-info-card">
        <div className="student-info-icon">
          <GraduationCap size={30} />
        </div>
        <div className="student-info-details">
          <h3>Student Name</h3>
          <p>2024-CSE-042</p>
        </div>
        <div className="student-info-divider"></div>
        <div className="student-info-item">
          <span>Department</span>
          <strong>Computer Science Engineering</strong>
        </div>
        <div className="student-info-item">
          <span>Year / Semester</span>
          <strong>III Year / V Semester</strong>
        </div>
        <div className="student-info-item">
          <span>Academic Year</span>
          <strong>2026 - 2027</strong>
        </div>
      </section>

      {/* Statistics */}
      <section className="dashboard-stats">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div className="stat-card" key={item.title}>
              <div className={`stat-icon ${item.color}`}>
                <Icon size={22} />
              </div>
              <div>
                <p>{item.title}</p>
                <h2>{item.value}</h2>
                <span>{item.subtitle}</span>
              </div>
            </div>
          );
        })}
      </section>

      {/* Main Dashboard Grid */}
      <section className="dashboard-grid">

        {/* Today's Timetable */}
        <div className="dashboard-card timetable-card">
          <div className="card-heading">
            <div>
              <h3>Today's Timetable</h3>
              <p>Your scheduled classes for today</p>
            </div>
            <CalendarDays size={21} />
          </div>

          <div className="timetable-list">
            {timetable.map((item) => (
              <div className="timetable-item" key={item.code}>
                <div className="class-time">
                  <Clock size={15} />
                  <span>{item.time}</span>
                </div>

                <div className="class-details">
                  <h4>{item.subject}</h4>
                  <p>{item.code} <span>•</span> {item.room}</p>
                </div>

                <span className={`class-status ${item.status.toLowerCase()}`}>
                  {item.status}
                </span>
              </div>
            ))}
          </div>

          <button className="view-all-button">
            View Full Timetable <ArrowRight size={16} />
          </button>
        </div>

        {/* Attendance */}
        <div className="dashboard-card attendance-card">
          <div className="card-heading">
            <div>
              <h3>Attendance Overview</h3>
              <p>Your current attendance status</p>
            </div>
            <ClipboardCheck size={21} />
          </div>

          <div className="attendance-circle">
            <div className="attendance-inner">
              <h2>87.5%</h2>
              <span>Overall</span>
            </div>
          </div>

          <div className="attendance-legend">
            <div><span className="legend-dot present"></span> Present <strong>140</strong></div>
            <div><span className="legend-dot absent"></span> Absent <strong>20</strong></div>
          </div>

          <div className="attendance-alert">
            <AlertCircle size={17} />
            <span>Maintain 75% minimum attendance in every subject.</span>
          </div>
        </div>

        {/* Announcements */}
        <div className="dashboard-card announcements-card">
          <div className="card-heading">
            <div>
              <h3>Announcements</h3>
              <p>Latest college updates and notices</p>
            </div>
            <Bell size={21} />
          </div>

          <div className="announcement-list">
            {announcements.map((item) => (
              <div className="announcement-item" key={item.title}>
                <div className="announcement-marker"></div>
                <div className="announcement-content">
                  <div className="announcement-title-row">
                    <h4>{item.title}</h4>
                    <span className={`announcement-tag ${item.type.toLowerCase()}`}>
                      {item.type}
                    </span>
                  </div>
                  <p>{item.description}</p>
                  <span className="announcement-date">{item.date}</span>
                </div>
              </div>
            ))}
          </div>

          <button className="view-all-button">
            View All Announcements <ArrowRight size={16} />
          </button>
        </div>

        {/* Upcoming Events */}
        <div className="dashboard-card events-card">
          <div className="card-heading">
            <div>
              <h3>Upcoming Activities</h3>
              <p>Important upcoming deadlines</p>
            </div>
            <CalendarDays size={21} />
          </div>

          <div className="events-list">
            {upcomingEvents.map((event) => (
              <div className="event-item" key={event.title}>
                <div className="event-date-icon">
                  <CalendarDays size={20} />
                </div>
                <div className="event-details">
                  <h4>{event.title}</h4>
                  <p>{event.date}</p>
                </div>
                <span>{event.category}</span>
              </div>
            ))}
          </div>

          <button className="view-all-button">
            View Academic Calendar <ArrowRight size={16} />
          </button>
        </div>

      </section>

      {/* Footer Note */}
      <div className="dashboard-footer">
        <MapPin size={15} />
        <span>Sri Venkateswara Engineering College · Student Academic Portal</span>
      </div>

    </div>
  );
}

export default Dashboard;
