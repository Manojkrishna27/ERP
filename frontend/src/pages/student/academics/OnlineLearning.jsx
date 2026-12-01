
import { useState } from "react";
import {
  Video,
  PlayCircle,
  CalendarDays,
  Clock,
  UserRound,
  Search,
  Radio,
  BookOpen,
  ExternalLink,
  FileText,
  GraduationCap,
} from "lucide-react";

import "./OnlineLearning.css";

const lectures = [
  {
    id: 1,
    title: "Introduction to Computer Networks",
    subject: "Computer Networks",
    faculty: "Dr. Rajesh Kumar",
    date: "28 Nov 2026",
    duration: "45 min",
    type: "Recorded",
    category: "Lecture",
    description: "Introduction to network fundamentals, types of networks and communication models.",
  },
  {
    id: 2,
    title: "OSI Reference Model",
    subject: "Computer Networks",
    faculty: "Dr. Rajesh Kumar",
    date: "25 Nov 2026",
    duration: "52 min",
    type: "Recorded",
    category: "Lecture",
    description: "Understanding all seven layers of the OSI reference model.",
  },
  {
    id: 3,
    title: "SQL Joins and Queries",
    subject: "Database Management",
    faculty: "Prof. Priya",
    date: "27 Nov 2026",
    duration: "40 min",
    type: "Recorded",
    category: "Tutorial",
    description: "Practical explanation of SQL joins and database queries.",
  },
  {
    id: 4,
    title: "Process Scheduling",
    subject: "Operating Systems",
    faculty: "Prof. Arun",
    date: "26 Nov 2026",
    duration: "48 min",
    type: "Recorded",
    category: "Lecture",
    description: "CPU scheduling algorithms and process management.",
  },
];

const liveClasses = [
  {
    id: 1,
    title: "Computer Networks - TCP/IP",
    subject: "Computer Networks",
    faculty: "Dr. Rajesh Kumar",
    date: "01 Dec 2026",
    time: "10:00 AM - 11:00 AM",
    platform: "Google Meet",
    status: "Upcoming",
  },
  {
    id: 2,
    title: "Database Normalization",
    subject: "Database Management",
    faculty: "Prof. Priya",
    date: "02 Dec 2026",
    time: "02:00 PM - 03:00 PM",
    platform: "Microsoft Teams",
    status: "Upcoming",
  },
];

const resources = [
  {
    id: 1,
    title: "Computer Networks Study Notes",
    subject: "Computer Networks",
    type: "PDF",
    size: "2.4 MB",
  },
  {
    id: 2,
    title: "DBMS Practical Guide",
    subject: "Database Management",
    type: "PDF",
    size: "1.8 MB",
  },
  {
    id: 3,
    title: "Operating Systems Presentation",
    subject: "Operating Systems",
    type: "PPT",
    size: "3.1 MB",
  },
];

const subjects = [
  "All Subjects",
  "Computer Networks",
  "Database Management",
  "Operating Systems",
];

function OnlineLearning() {
  const [activeTab, setActiveTab] = useState("recorded");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("All Subjects");

  const filteredLectures = lectures.filter((lecture) => {
    const matchesSearch =
      lecture.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lecture.subject.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesSubject =
      selectedSubject === "All Subjects" ||
      lecture.subject === selectedSubject;

    return matchesSearch && matchesSubject;
  });

  const filteredClasses = liveClasses.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.subject.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesSubject =
      selectedSubject === "All Subjects" ||
      item.subject === selectedSubject;

    return matchesSearch && matchesSubject;
  });

  const filteredResources = resources.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.subject.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesSubject =
      selectedSubject === "All Subjects" ||
      item.subject === selectedSubject;

    return matchesSearch && matchesSubject;
  });

  const handleWatch = (title) => {
    alert(`"${title}" recording will be available after video integration.`);
  };

  const handleJoin = (title) => {
    alert(`The meeting link for "${title}" will be added later.`);
  };

  const handleResource = (title) => {
    alert(`"${title}" will be downloadable after backend integration.`);
  };

  return (
    <div className="online-learning-page">
      <div className="online-header">
        <div>
          <span className="online-eyebrow">ACADEMIC RESOURCES</span>
          <h1>Online Learning</h1>
          <p>Access recorded lectures, live classes and study resources.</p>
        </div>

        <div className="online-header-icon">
          <GraduationCap size={34} />
        </div>
      </div>

      <div className="online-stats">
        <div className="online-stat-card">
          <div className="online-stat-icon blue">
            <Video size={21} />
          </div>
          <div>
            <span>Recorded Lectures</span>
            <h2>{lectures.length}</h2>
          </div>
        </div>

        <div className="online-stat-card">
          <div className="online-stat-icon green">
            <Radio size={21} />
          </div>
          <div>
            <span>Upcoming Classes</span>
            <h2>{liveClasses.length}</h2>
          </div>
        </div>

        <div className="online-stat-card">
          <div className="online-stat-icon gold">
            <BookOpen size={21} />
          </div>
          <div>
            <span>Study Resources</span>
            <h2>{resources.length}</h2>
          </div>
        </div>
      </div>

      <div className="online-content-card">
        <div className="online-toolbar">
          <div className="online-tabs">
            <button
              className={activeTab === "recorded" ? "active" : ""}
              onClick={() => setActiveTab("recorded")}
            >
              <PlayCircle size={17} />
              Recorded Lectures
            </button>

            <button
              className={activeTab === "live" ? "active" : ""}
              onClick={() => setActiveTab("live")}
            >
              <Radio size={17} />
              Live Classes
            </button>

            <button
              className={activeTab === "resources" ? "active" : ""}
              onClick={() => setActiveTab("resources")}
            >
              <FileText size={17} />
              Study Resources
            </button>
          </div>

          <div className="online-filters">
            <div className="online-search">
              <Search size={17} />
              <input
                type="text"
                placeholder="Search learning materials..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
            >
              {subjects.map((subject) => (
                <option key={subject} value={subject}>
                  {subject}
                </option>
              ))}
            </select>
          </div>
        </div>

        {activeTab === "recorded" && (
          <div className="online-section">
            <div className="online-section-heading">
              <div>
                <h2>Recorded Lectures</h2>
                <p>Watch lectures shared by your faculty.</p>
              </div>
              <span>{filteredLectures.length} lectures</span>
            </div>

            <div className="lecture-grid">
              {filteredLectures.map((lecture) => (
                <div className="lecture-card" key={lecture.id}>
                  <div className="lecture-thumbnail">
                    <div className="lecture-play-icon">
                      <PlayCircle size={42} />
                    </div>
                    <span>{lecture.duration}</span>
                  </div>

                  <div className="lecture-details">
                    <span className="lecture-subject">{lecture.subject}</span>
                    <h3>{lecture.title}</h3>
                    <p>{lecture.description}</p>

                    <div className="lecture-meta">
                      <span>
                        <UserRound size={14} />
                        {lecture.faculty}
                      </span>
                      <span>
                        <CalendarDays size={14} />
                        {lecture.date}
                      </span>
                    </div>

                    <button
                      className="watch-button"
                      onClick={() => handleWatch(lecture.title)}
                    >
                      <PlayCircle size={17} />
                      Watch Recording
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {filteredLectures.length === 0 && (
              <div className="online-empty">
                No recorded lectures found.
              </div>
            )}
          </div>
        )}

        {activeTab === "live" && (
          <div className="online-section">
            <div className="online-section-heading">
              <div>
                <h2>Upcoming Live Classes</h2>
                <p>Check your scheduled online classes.</p>
              </div>
              <span>{filteredClasses.length} classes</span>
            </div>

            <div className="live-class-list">
              {filteredClasses.map((item) => (
                <div className="live-class-card" key={item.id}>
                  <div className="live-class-icon">
                    <Video size={25} />
                  </div>

                  <div className="live-class-details">
                    <span className="lecture-subject">{item.subject}</span>
                    <h3>{item.title}</h3>

                    <div className="live-class-meta">
                      <span>
                        <UserRound size={15} />
                        {item.faculty}
                      </span>
                      <span>
                        <CalendarDays size={15} />
                        {item.date}
                      </span>
                      <span>
                        <Clock size={15} />
                        {item.time}
                      </span>
                    </div>

                    <small>{item.platform}</small>
                  </div>

                  <div className="live-class-action">
                    <span className="upcoming-badge">{item.status}</span>
                    <button
                      className="join-class-button"
                      onClick={() => handleJoin(item.title)}
                    >
                      Join Class
                      <ExternalLink size={15} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {filteredClasses.length === 0 && (
              <div className="online-empty">
                No upcoming classes found.
              </div>
            )}
          </div>
        )}

        {activeTab === "resources" && (
          <div className="online-section">
            <div className="online-section-heading">
              <div>
                <h2>Study Resources</h2>
                <p>Find notes and presentations shared by faculty.</p>
              </div>
              <span>{filteredResources.length} resources</span>
            </div>

            <div className="resource-list">
              {filteredResources.map((resource) => (
                <div className="resource-card" key={resource.id}>
                  <div className="resource-file-icon">
                    <FileText size={23} />
                  </div>

                  <div className="resource-details">
                    <h3>{resource.title}</h3>
                    <p>{resource.subject}</p>
                    <span>{resource.type} · {resource.size}</span>
                  </div>

                  <button
                    className="resource-button"
                    onClick={() => handleResource(resource.title)}
                  >
                    View Resource
                    <ExternalLink size={15} />
                  </button>
                </div>
              ))}
            </div>

            {filteredResources.length === 0 && (
              <div className="online-empty">
                No study resources found.
              </div>
            )}
          </div>
        )}
      </div>

      <div className="online-note">
        <strong>Note:</strong> This module currently uses sample learning data.
        Video playback, live meeting links and resource downloads will be
        connected during backend integration.
      </div>
    </div>
  );
}

export default OnlineLearning;
