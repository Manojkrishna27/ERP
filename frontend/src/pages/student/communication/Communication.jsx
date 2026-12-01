
import { useState } from "react";
import {
  Megaphone,
  MessageCircle,
  Bell,
  CalendarDays,
  ArrowLeft,
  ArrowRight,
  Pin,
} from "lucide-react";
import "./Communication.css";

const modules = [
  { id: "notices", title: "Notices & Announcements", icon: Megaphone },
  { id: "messages", title: "Faculty & Department Messages", icon: MessageCircle },
  { id: "notifications", title: "Notification Preferences", icon: Bell },
  { id: "events", title: "Events, Clubs & Activities", icon: CalendarDays },
];

const initialNotices = [
  {
    id: 1,
    title: "Internal Assessment Examination",
    department: "Examination Cell",
    date: "30 Nov 2026",
    category: "Examination",
    priority: "Important",
    description: "The second internal assessment examination timetable will be published shortly. Students should contact their respective departments for further details.",
  },
  {
    id: 2,
    title: "Semester Fee Payment Reminder",
    department: "Accounts Department",
    date: "28 Nov 2026",
    category: "Accounts",
    priority: "Urgent",
    description: "Students are requested to clear their outstanding semester fees before the due date.",
  },
  {
    id: 3,
    title: "Department Technical Symposium",
    department: "Computer Science Department",
    date: "26 Nov 2026",
    category: "Department",
    priority: "Normal",
    description: "The department is organizing a technical symposium. Interested students can contact their class mentor.",
  },
  {
    id: 4,
    title: "Library Working Hours",
    department: "Central Library",
    date: "24 Nov 2026",
    category: "General",
    priority: "Normal",
    description: "The library will remain open until 7 PM during the examination preparation period.",
  },
];

const initialMessages = [
  {
    id: 1,
    sender: "Class Mentor",
    role: "Faculty",
    date: "30 Nov 2026",
    subject: "Assignment Submission",
    message: "Please submit your pending assignments before the announced deadline.",
    unread: true,
  },
  {
    id: 2,
    sender: "HOD - CSE",
    role: "Department",
    date: "29 Nov 2026",
    subject: "Department Meeting",
    message: "Students are requested to check the department notice board for upcoming academic activities.",
    unread: true,
  },
  {
    id: 3,
    sender: "Academic Coordinator",
    role: "Faculty",
    date: "27 Nov 2026",
    subject: "Academic Progress",
    message: "Please review your attendance and internal assessment marks.",
    unread: false,
  },
];

const initialEvents = [
  {
    id: 1,
    title: "National Level Technical Symposium",
    category: "Technical",
    date: "10 Dec 2026",
    venue: "Main Auditorium",
    description: "Technical competitions, project demonstrations, and expert sessions.",
    status: "Registration Open",
  },
  {
    id: 2,
    title: "Annual Sports Meet",
    category: "Sports",
    date: "15 Dec 2026",
    venue: "College Sports Ground",
    description: "Inter-department sports competitions and athletic events.",
    status: "Registration Open",
  },
  {
    id: 3,
    title: "Cultural Club Festival",
    category: "Cultural",
    date: "20 Dec 2026",
    venue: "Open Air Theatre",
    description: "Music, dance, drama, and student cultural performances.",
    status: "Coming Soon",
  },
];

function Communication() {
  const [activeModule, setActiveModule] = useState("overview");
  const [notices] = useState(initialNotices);
  const [selectedNotice, setSelectedNotice] = useState(null);
  const [messages, setMessages] = useState(initialMessages);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [preferences, setPreferences] = useState({
    push: true,
    email: true,
    sms: false,
    academic: true,
    examination: true,
    events: true,
    general: false,
  });
  const [registeredEvents, setRegisteredEvents] = useState([]);
  const [noticeFilter, setNoticeFilter] = useState("All");

  const openModule = (id) => {
    setSelectedNotice(null);
    setSelectedMessage(null);
    setActiveModule(id);
  };

  const goBack = () => {
    setSelectedNotice(null);
    setSelectedMessage(null);
    setActiveModule("overview");
  };

  const togglePreference = (key) => {
    setPreferences((previous) => ({
      ...previous,
      [key]: !previous[key],
    }));
  };

  const openMessage = (message) => {
    setSelectedMessage(message);
    setMessages((previous) =>
      previous.map((item) =>
        item.id === message.id ? { ...item, unread: false } : item
      )
    );
  };

  const registerEvent = (eventId) => {
    setRegisteredEvents((previous) =>
      previous.includes(eventId)
        ? previous
        : [...previous, eventId]
    );
  };

  const filteredNotices =
    noticeFilter === "All"
      ? notices
      : notices.filter((notice) => notice.category === noticeFilter);

  const activeTitle = modules.find(
    (module) => module.id === activeModule
  )?.title;

  const renderModule = () => {
    switch (activeModule) {
      case "notices":
        return (
          <div className="communication-panel">
            {selectedNotice ? (
              <>
                <button
                  className="communication-back-button"
                  onClick={() => setSelectedNotice(null)}
                >
                  <ArrowLeft size={16} /> Back to Notices
                </button>
                <div className="notice-detail">
                  <span className="communication-category">
                    {selectedNotice.category}
                  </span>
                  <h2>{selectedNotice.title}</h2>
                  <p className="communication-muted">
                    {selectedNotice.department} · {selectedNotice.date}
                  </p>
                  <p>{selectedNotice.description}</p>
                  <span className={`priority-badge ${selectedNotice.priority.toLowerCase()}`}>
                    {selectedNotice.priority}
                  </span>
                </div>
              </>
            ) : (
              <>
                <div className="communication-section-heading">
                  <div>
                    <h2>College Notices & Announcements</h2>
                    <p>Stay updated with important college information.</p>
                  </div>
                  <select
                    value={noticeFilter}
                    onChange={(e) => setNoticeFilter(e.target.value)}
                  >
                    <option>All</option>
                    <option>Examination</option>
                    <option>Accounts</option>
                    <option>Department</option>
                    <option>General</option>
                  </select>
                </div>
                {filteredNotices.map((notice) => (
                  <button
                    className="notice-card"
                    key={notice.id}
                    onClick={() => setSelectedNotice(notice)}
                  >
                    <div className="notice-card-top">
                      <span className="communication-category">
                        {notice.category}
                      </span>
                      <span className={`priority-badge ${notice.priority.toLowerCase()}`}>
                        {notice.priority}
                      </span>
                    </div>
                    <h3>{notice.title}</h3>
                    <p>{notice.description}</p>
                    <div className="notice-footer">
                      <span>{notice.department}</span>
                      <span>{notice.date}</span>
                    </div>
                  </button>
                ))}
                {filteredNotices.length === 0 && (
                  <p className="communication-empty">No notices in this category.</p>
                )}
              </>
            )}
          </div>
        );

      case "messages":
        return (
          <div className="communication-panel">
            {selectedMessage ? (
              <>
                <button
                  className="communication-back-button"
                  onClick={() => setSelectedMessage(null)}
                >
                  <ArrowLeft size={16} /> Back to Messages
                </button>
                <div className="message-detail">
                  <h2>{selectedMessage.subject}</h2>
                  <p className="communication-muted">
                    From: {selectedMessage.sender} ({selectedMessage.role})
                  </p>
                  <p className="communication-muted">{selectedMessage.date}</p>
                  <div className="message-content">
                    {selectedMessage.message}
                  </div>
                </div>
              </>
            ) : (
              <>
                <h2>Messages</h2>
                <p className="communication-description">
                  Messages from your faculty, mentors, and departments.
                </p>
                {messages.map((message) => (
                  <button
                    className={`message-card ${message.unread ? "unread" : ""}`}
                    key={message.id}
                    onClick={() => openMessage(message)}
                  >
                    <div className="message-avatar">
                      <MessageCircle size={20} />
                    </div>
                    <div className="message-card-content">
                      <div className="message-card-top">
                        <strong>{message.sender}</strong>
                        {message.unread && <span className="unread-dot">New</span>}
                      </div>
                      <h3>{message.subject}</h3>
                      <p>{message.message}</p>
                      <small>{message.date} · {message.role}</small>
                    </div>
                    <ArrowRight size={17} />
                  </button>
                ))}
              </>
            )}
          </div>
        );

      case "notifications":
        return (
          <div className="communication-panel">
            <h2>Notification Preferences</h2>
            <p className="communication-description">
              Choose how and which college updates you want to receive.
            </p>
            <div className="preference-group">
              <h3>Notification Channels</h3>
              {[
                ["push", "Push Notifications", "Receive updates through the portal or app."],
                ["email", "Email Notifications", "Receive college updates through email."],
                ["sms", "SMS Notifications", "Receive important alerts through SMS."],
              ].map(([key, title, description]) => (
                <div className="preference-row" key={key}>
                  <div>
                    <strong>{title}</strong>
                    <p>{description}</p>
                  </div>
                  <button
                    className={`toggle-switch ${preferences[key] ? "enabled" : ""}`}
                    onClick={() => togglePreference(key)}
                    aria-label={`Toggle ${title}`}
                    aria-pressed={preferences[key]}
                  >
                    <span />
                  </button>
                </div>
              ))}
            </div>
            <div className="preference-group">
              <h3>Types of Notifications</h3>
              {[
                ["academic", "Academic Updates"],
                ["examination", "Examination Alerts"],
                ["events", "Events and Club Updates"],
                ["general", "General Announcements"],
              ].map(([key, title]) => (
                <div className="preference-row" key={key}>
                  <strong>{title}</strong>
                  <button
                    className={`toggle-switch ${preferences[key] ? "enabled" : ""}`}
                    onClick={() => togglePreference(key)}
                    aria-label={`Toggle ${title}`}
                    aria-pressed={preferences[key]}
                  >
                    <span />
                  </button>
                </div>
              ))}
            </div>
            <p className="communication-note">
              Preferences are currently stored only in this page's temporary state.
            </p>
          </div>
        );

      case "events":
        return (
          <div className="communication-panel">
            <h2>Events, Clubs & Activities</h2>
            <p className="communication-description">
              Discover upcoming college events and student activities.
            </p>
            <div className="event-grid">
              {initialEvents.map((event) => (
                <div className="event-card" key={event.id}>
                  <div className="event-card-icon">
                    <CalendarDays size={27} />
                  </div>
                  <span className="communication-category">{event.category}</span>
                  <h3>{event.title}</h3>
                  <p>{event.description}</p>
                  <div className="event-details">
                    <span><CalendarDays size={15} /> {event.date}</span>
                    <span><Pin size={15} /> {event.venue}</span>
                  </div>
                  <button
                    className="event-register-button"
                    disabled={registeredEvents.includes(event.id) || event.status !== "Registration Open"}
                    onClick={() => registerEvent(event.id)}
                  >
                    {registeredEvents.includes(event.id)
                      ? "Registered"
                      : event.status === "Registration Open"
                        ? "Register Interest"
                        : event.status}
                  </button>
                </div>
              ))}
            </div>
            <p className="communication-note">
              Event registration is a frontend demonstration and does not submit to the college.
            </p>
          </div>
        );

      default:
        return (
          <>
            <div className="communication-welcome">
              <h2>Stay Connected with Your College</h2>
              <p>
                Get notices, communicate with faculty, manage notifications,
                and explore college events.
              </p>
            </div>
            <div className="communication-grid">
              {modules.map((module) => {
                const Icon = module.icon;
                return (
                  <button
                    className="communication-module-card"
                    key={module.id}
                    onClick={() => openModule(module.id)}
                  >
                    <span className="communication-icon">
                      <Icon size={27} />
                    </span>
                    <strong>{module.title}</strong>
                    <span className="communication-open">
                      Open Module <ArrowRight size={15} />
                    </span>
                  </button>
                );
              })}
            </div>
          </>
        );
    }
  };

  return (
    <div className="communication-page">
      <div className="communication-heading">
        <div>
          <p className="communication-breadcrumb">STUDENT PORTAL / COMMUNICATION</p>
          <h1>Communication</h1>
          <p>Stay informed and connected with your college.</p>
        </div>
      </div>

      {activeModule !== "overview" && (
        <button
          className="communication-back-button"
          onClick={goBack}
        >
          <ArrowLeft size={16} /> Back to Communication
        </button>
      )}

      {activeTitle && <h2 className="communication-active-title">{activeTitle}</h2>}
      {renderModule()}
    </div>
  );
}

export default Communication;
