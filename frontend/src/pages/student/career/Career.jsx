
import { useState } from "react";
import {
  BriefcaseBusiness,
  GraduationCap,
  Users,
  CalendarDays,
  MessageSquare,
  MapPin,
  Clock,
  ArrowRight,
  CheckCircle,
  Send,
} from "lucide-react";

import "./Career.css";

const modules = [
  {
    id: "placements",
    title: "Placement Opportunities",
    description: "Explore jobs and campus recruitment drives.",
    icon: BriefcaseBusiness,
  },
  {
    id: "internships",
    title: "Internships",
    description: "Find internships and track your applications.",
    icon: GraduationCap,
  },
  {
    id: "clubs",
    title: "Clubs & Activities",
    description: "Explore technical, cultural and sports clubs.",
    icon: Users,
  },
  {
    id: "events",
    title: "Campus Events",
    description: "Discover workshops, seminars and events.",
    icon: CalendarDays,
  },
  {
    id: "feedback",
    title: "Feedback & Evaluation",
    description: "Share your feedback about courses and faculty.",
    icon: MessageSquare,
  },
];

const jobs = [
  {
    id: 1,
    company: "TCS",
    role: "Software Developer",
    type: "Full Time",
    location: "Chennai",
    package: "₹4.5 LPA",
    deadline: "10 Dec 2026",
  },
  {
    id: 2,
    company: "Infosys",
    role: "Systems Engineer",
    type: "Full Time",
    location: "Bangalore",
    package: "₹5 LPA",
    deadline: "15 Dec 2026",
  },
  {
    id: 3,
    company: "Zoho",
    role: "Web Developer",
    type: "Full Time",
    location: "Chennai",
    package: "₹6 LPA",
    deadline: "20 Dec 2026",
  },
];

const internships = [
  {
    id: 1,
    company: "Microsoft",
    role: "Frontend Development Intern",
    duration: "3 Months",
    mode: "Hybrid",
  },
  {
    id: 2,
    company: "Google",
    role: "Cloud Computing Intern",
    duration: "6 Months",
    mode: "Remote",
  },
  {
    id: 3,
    company: "Zoho",
    role: "UI/UX Design Intern",
    duration: "2 Months",
    mode: "On-site",
  },
];

const clubs = [
  {
    name: "Coding Club",
    category: "Technical",
    description: "Programming contests, coding challenges and hackathons.",
  },
  {
    name: "Robotics Club",
    category: "Technical",
    description: "Robotics projects, automation and innovation.",
  },
  {
    name: "Cultural Club",
    category: "Cultural",
    description: "Music, dance, drama and cultural celebrations.",
  },
  {
    name: "Sports Club",
    category: "Sports",
    description: "Sports competitions and fitness activities.",
  },
];

const events = [
  {
    name: "National Technical Symposium",
    date: "05 Dec 2026",
    time: "10:00 AM",
    venue: "Main Auditorium",
    category: "Technical",
  },
  {
    name: "Web Development Workshop",
    date: "08 Dec 2026",
    time: "09:30 AM",
    venue: "Computer Lab 2",
    category: "Workshop",
  },
  {
    name: "Cultural Fest",
    date: "15 Dec 2026",
    time: "04:00 PM",
    venue: "College Ground",
    category: "Cultural",
  },
];

function Career() {
  const [activeModule, setActiveModule] = useState("overview");
  const [appliedJobs, setAppliedJobs] = useState([]);
  const [appliedInternships, setAppliedInternships] = useState([]);
  const [joinedClubs, setJoinedClubs] = useState([]);
  const [registeredEvents, setRegisteredEvents] = useState([]);
  const [feedback, setFeedback] = useState({
    category: "Course Feedback",
    subject: "",
    message: "",
  });
  const [feedbackList, setFeedbackList] = useState([]);

  const toggleItem = (setter, current, id) => {
    setter(
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  const renderContent = () => {
    switch (activeModule) {
      case "placements":
        return (
          <div className="career-content">
            <h2>Placement Opportunities</h2>
            <p className="career-subtitle">
              Explore available job opportunities.
            </p>

            <div className="career-list">
              {jobs.map((job) => (
                <div className="career-item" key={job.id}>
                  <div className="career-item-top">
                    <div>
                      <h3>{job.role}</h3>
                      <span className="career-company">{job.company}</span>
                    </div>
                    <span className="career-tag">{job.type}</span>
                  </div>

                  <div className="career-details">
                    <span><MapPin size={15} /> {job.location}</span>
                    <span><BriefcaseBusiness size={15} /> {job.package}</span>
                    <span><Clock size={15} /> Apply by {job.deadline}</span>
                  </div>

                  <button
                    className="career-action"
                    disabled={appliedJobs.includes(job.id)}
                    onClick={() =>
                      toggleItem(setAppliedJobs, appliedJobs, job.id)
                    }
                  >
                    {appliedJobs.includes(job.id)
                      ? "Application Submitted"
                      : "Apply Now"}
                    <ArrowRight size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        );

      case "internships":
        return (
          <div className="career-content">
            <h2>Internship Opportunities</h2>
            <p className="career-subtitle">
              Explore internship opportunities and apply.
            </p>

            <div className="career-list">
              {internships.map((item) => (
                <div className="career-item" key={item.id}>
                  <h3>{item.role}</h3>
                  <span className="career-company">{item.company}</span>

                  <div className="career-details">
                    <span><Clock size={15} /> {item.duration}</span>
                    <span><MapPin size={15} /> {item.mode}</span>
                  </div>

                  <button
                    className="career-action"
                    disabled={appliedInternships.includes(item.id)}
                    onClick={() =>
                      toggleItem(
                        setAppliedInternships,
                        appliedInternships,
                        item.id
                      )
                    }
                  >
                    {appliedInternships.includes(item.id)
                      ? "Application Submitted"
                      : "Apply for Internship"}
                    <ArrowRight size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        );

      case "clubs":
        return (
          <div className="career-content">
            <h2>Clubs & Activities</h2>
            <p className="career-subtitle">
              Participate in college clubs and activities.
            </p>

            <div className="career-grid">
              {clubs.map((club) => (
                <div className="career-item" key={club.name}>
                  <Users size={25} className="career-item-icon" />
                  <span className="career-tag">{club.category}</span>
                  <h3>{club.name}</h3>
                  <p>{club.description}</p>

                  <button
                    className="career-action"
                    disabled={joinedClubs.includes(club.name)}
                    onClick={() =>
                      toggleItem(
                        setJoinedClubs,
                        joinedClubs,
                        club.name
                      )
                    }
                  >
                    {joinedClubs.includes(club.name)
                      ? "Interest Registered"
                      : "Join Club"}
                    <ArrowRight size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        );

      case "events":
        return (
          <div className="career-content">
            <h2>Upcoming Campus Events</h2>
            <p className="career-subtitle">
              Stay updated with college activities.
            </p>

            <div className="career-list">
              {events.map((event) => (
                <div className="career-item" key={event.name}>
                  <span className="career-tag">{event.category}</span>
                  <h3>{event.name}</h3>

                  <div className="career-details">
                    <span><CalendarDays size={15} /> {event.date}</span>
                    <span><Clock size={15} /> {event.time}</span>
                    <span><MapPin size={15} /> {event.venue}</span>
                  </div>

                  <button
                    className="career-action"
                    disabled={registeredEvents.includes(event.name)}
                    onClick={() =>
                      toggleItem(
                        setRegisteredEvents,
                        registeredEvents,
                        event.name
                      )
                    }
                  >
                    {registeredEvents.includes(event.name)
                      ? "Registered"
                      : "Register Interest"}
                    <ArrowRight size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        );

      case "feedback":
        return (
          <div className="career-content">
            <h2>Feedback & Course Evaluation</h2>
            <p className="career-subtitle">
              Share your suggestions and feedback.
            </p>

            <form
              className="career-feedback-form"
              onSubmit={(e) => {
                e.preventDefault();
                setFeedbackList([
                  ...feedbackList,
                  { ...feedback, id: Date.now() },
                ]);
                setFeedback({
                  category: "Course Feedback",
                  subject: "",
                  message: "",
                });
                alert("Feedback submitted successfully!");
              }}
            >
              <label>Feedback Category</label>
              <select
                value={feedback.category}
                onChange={(e) =>
                  setFeedback({ ...feedback, category: e.target.value })
                }
              >
                <option>Course Feedback</option>
                <option>Faculty Feedback</option>
                <option>Campus Facilities</option>
                <option>General Suggestion</option>
              </select>

              <label>Subject</label>
              <input
                type="text"
                placeholder="Enter subject"
                value={feedback.subject}
                onChange={(e) =>
                  setFeedback({ ...feedback, subject: e.target.value })
                }
                required
              />

              <label>Your Feedback</label>
              <textarea
                placeholder="Write your feedback here..."
                value={feedback.message}
                onChange={(e) =>
                  setFeedback({ ...feedback, message: e.target.value })
                }
                rows="5"
                required
              />

              <button className="career-action" type="submit">
                Submit Feedback <Send size={16} />
              </button>
            </form>

            {feedbackList.length > 0 && (
              <div className="career-feedback-history">
                <h3>Submitted Feedback</h3>
                {feedbackList.map((item) => (
                  <div className="career-item" key={item.id}>
                    <span className="career-tag">{item.category}</span>
                    <h3>{item.subject}</h3>
                    <p>{item.message}</p>
                    <span className="career-status">
                      <CheckCircle size={15} /> Submitted
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        );

      default:
        return (
          <div className="career-content">
            <h2>Career & Campus Overview</h2>
            <p className="career-subtitle">
              Explore opportunities and participate in campus life.
            </p>

            <div className="career-grid">
              {modules.map((module) => {
                const Icon = module.icon;

                return (
                  <button
                    className="career-module-card"
                    key={module.id}
                    onClick={() => setActiveModule(module.id)}
                  >
                    <Icon size={28} />
                    <h3>{module.title}</h3>
                    <p>{module.description}</p>
                    <span>Explore <ArrowRight size={15} /></span>
                  </button>
                );
              })}
            </div>
          </div>
        );
    }
  };

  return (
    <div className="career-page">
      <div className="career-header">
        <div>
          <span className="career-eyebrow">STUDENT PORTAL</span>
          <h1>Career & Campus</h1>
          <p>Build your career and make the most of campus life.</p>
        </div>
      </div>

      {activeModule !== "overview" && (
        <button
          className="career-back-button"
          onClick={() => setActiveModule("overview")}
        >
          <ArrowRight size={16} className="career-back-icon" />
          Back to Overview
        </button>
      )}

      {renderContent()}
    </div>
  );
}

export default Career;
