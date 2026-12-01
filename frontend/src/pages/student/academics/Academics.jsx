
import { useState } from "react";

import {
  CalendarDays,
  BookOpen,
  FileText,
  ClipboardList,
  GraduationCap,
  ChartNoAxesCombined,
  CalendarCheck,
  Video,
  Clock,
  ArrowRight,
  BookMarked,
  AlertCircle,
  Users,
} from "lucide-react";

import "./Academics.css";

import Timetable from "./Timetable";
import Courses from "./Courses";
import Materials from "./Materials";
import Assignments from "./Assignments";
import Examinations from "./Examinations";
import MarksProgress from "./MarksProgress";
import SubjectAttendance from "./SubjectAttendance";
import OnlineLearning from "./OnlineLearning";

// Academic Modules
const academicModules = [
  {
    title: "Timetable & Calendar",
    description: "View your daily class timetable and academic calendar.",
    icon: CalendarDays,
    color: "blue",
    tab: "timetable",
  },
  {
    title: "Courses & Subjects",
    description: "Explore your semester courses, subjects and faculty.",
    icon: BookOpen,
    color: "purple",
    tab: "courses",
  },
  {
    title: "Syllabus & Materials",
    description: "Access syllabus, lecture notes and study materials.",
    icon: BookMarked,
    color: "green",
    tab: "materials",
  },
  {
    title: "Assignments",
    description: "View instructions, submit assignments and track status.",
    icon: ClipboardList,
    color: "orange",
    tab: "assignments",
  },
  {
    title: "Examinations",
    description: "Check exam schedules, hall tickets, seating and results.",
    icon: GraduationCap,
    color: "red",
    tab: "examinations",
  },
  {
    title: "Marks & Progress",
    description: "Monitor internal marks, grades and academic progress.",
    icon: ChartNoAxesCombined,
    color: "cyan",
    tab: "marks",
  },
  {
    title: "Subject Attendance",
    description: "Track attendance and identify subject-wise shortages.",
    icon: CalendarCheck,
    color: "yellow",
    tab: "attendance",
  },
  {
    title: "Online Learning",
    description: "Access recorded lectures and online-class links.",
    icon: Video,
    color: "pink",
    tab: "learning",
  },
];

// Sample Subject Data
const subjects = [
  {
    code: "CS3491",
    name: "Computer Networks",
    faculty: "Dr. Kumar",
    attendance: 92,
  },
  {
    code: "CS3492",
    name: "Database Management",
    faculty: "Prof. Priya",
    attendance: 86,
  },
  {
    code: "CS3493",
    name: "Operating Systems",
    faculty: "Dr. Ravi",
    attendance: 72,
  },
  {
    code: "CS3494",
    name: "Software Engineering",
    faculty: "Prof. Divya",
    attendance: 95,
  },
];

// Sample Upcoming Tasks
const upcomingTasks = [
  {
    title: "Database Management Assignment",
    subject: "CS3492",
    date: "02 Dec 2026",
    status: "Pending",
  },
  {
    title: "Computer Networks Internal Test",
    subject: "CS3491",
    date: "05 Dec 2026",
    status: "Upcoming",
  },
  {
    title: "Operating Systems Record Submission",
    subject: "CS3493",
    date: "08 Dec 2026",
    status: "Pending",
  },
];

function Academics() {
  const [activeTab, setActiveTab] = useState("overview");

  // Back to Academics Overview
  const handleBack = () => {
    setActiveTab("overview");
  };

  // Timetable Page
  if (activeTab === "timetable") {
    return (
      <div className="academics-page">
        <button className="back-button" onClick={handleBack}>
          ← Back to Academics
        </button>
        <Timetable />
      </div>
    );
  }

  // Courses Page
  if (activeTab === "courses") {
    return (
      <div className="academics-page">
        <button className="back-button" onClick={handleBack}>
          ← Back to Academics
        </button>
        <Courses />
      </div>
    );
  }

  // Syllabus & Materials Page
  if (activeTab === "materials") {
    return (
      <div className="academics-page">
        <button className="back-button" onClick={handleBack}>
          ← Back to Academics
        </button>
        <Materials />
      </div>
    );
  }

  // Assignments Page
  if (activeTab === "assignments") {
    return (
      <div className="academics-page">
        <button className="back-button" onClick={handleBack}>
          ← Back to Academics
        </button>
        <Assignments />
      </div>
    );
  }

  // Examinations Page
  if (activeTab === "examinations") {
    return (
      <div className="academics-page">
        <button className="back-button" onClick={handleBack}>
          ← Back to Academics
        </button>
        <Examinations />
      </div>
    );
  }

  // Marks & Progress Page
  if (activeTab === "marks") {
    return (
      <div className="academics-page">
        <button className="back-button" onClick={handleBack}>
          ← Back to Academics
        </button>
        <MarksProgress />
      </div>
    );
  }

  // Subject Attendance Page
  if (activeTab === "attendance") {
    return (
      <div className="academics-page">
        <button className="back-button" onClick={handleBack}>
          ← Back to Academics
        </button>
        <SubjectAttendance />
      </div>
    );
  }

  // Online Learning Page
  if (activeTab === "learning") {
    return (
      <div className="academics-page">
        <button className="back-button" onClick={handleBack}>
          ← Back to Academics
        </button>
        <OnlineLearning />
      </div>
    );
  }

  // Academics Overview
  return (
    <div className="academics-page">

      {/* Page Header */}
      <section className="academics-header">
        <div>
          <span className="academics-eyebrow">
            STUDENT PORTAL / ACADEMICS
          </span>

          <h1>Academic Overview</h1>

          <p>
            Manage your courses, learning activities and academic performance.
          </p>
        </div>

        <div className="semester-badge">
          <GraduationCap size={20} />

          <div>
            <span>Current Semester</span>
            <strong>V Semester · 2026–2027</strong>
          </div>
        </div>
      </section>

      {/* Summary Cards */}
      <section className="academic-summary">

        <div className="academic-summary-card">
          <div className="summary-icon blue">
            <BookOpen size={22} />
          </div>

          <div>
            <span>Total Subjects</span>
            <h2>06</h2>
            <p>Current semester</p>
          </div>
        </div>

        <div className="academic-summary-card">
          <div className="summary-icon purple">
            <Clock size={22} />
          </div>

          <div>
            <span>Weekly Classes</span>
            <h2>30</h2>
            <p>Monday to Saturday</p>
          </div>
        </div>

        <div className="academic-summary-card">
          <div className="summary-icon green">
            <ClipboardList size={22} />
          </div>

          <div>
            <span>Pending Assignments</span>
            <h2>02</h2>
            <p>Require submission</p>
          </div>
        </div>

        <div className="academic-summary-card">
          <div className="summary-icon orange">
            <ChartNoAxesCombined size={22} />
          </div>

          <div>
            <span>Overall Attendance</span>
            <h2>87.5%</h2>
            <p>Current semester</p>
          </div>
        </div>

      </section>

      {/* Academic Modules */}
      <section className="academic-modules-section">

        <div className="academic-section-heading">
          <div>
            <h2>Academic Services</h2>
            <p>Access all your academic resources in one place.</p>
          </div>
        </div>

        <div className="academic-modules-grid">

          {academicModules.map((module) => {
            const Icon = module.icon;

            return (
              <button
                className="academic-module-card"
                key={module.tab}
                onClick={() => setActiveTab(module.tab)}
              >

                <div className={`module-icon ${module.color}`}>
                  <Icon size={23} />
                </div>

                <h3>{module.title}</h3>

                <p>{module.description}</p>

                <span className="module-link">
                  Explore Section <ArrowRight size={15} />
                </span>

              </button>
            );
          })}

        </div>
      </section>

      {/* Bottom Sections */}
      <section className="academics-bottom-grid">

        {/* Subject Overview */}
        <div className="academics-panel">

          <div className="academic-section-heading">
            <div>
              <h2>Subject Overview</h2>
              <p>Your current semester subjects</p>
            </div>

            <BookOpen size={20} />
          </div>

          <div className="subject-list">

            {subjects.map((subject) => (
              <div className="subject-row" key={subject.code}>

                <div className="subject-info">
                  <strong>{subject.name}</strong>

                  <span>
                    {subject.code} · {subject.faculty}
                  </span>
                </div>

                <div className="subject-attendance">

                  <strong
                    className={
                      subject.attendance < 75 ? "shortage" : ""
                    }
                  >
                    {subject.attendance}%
                  </strong>

                  <div className="subject-progress">
                    <div
                      className={
                        subject.attendance < 75
                          ? "shortage-bar"
                          : ""
                      }
                      style={{
                        width: `${subject.attendance}%`,
                      }}
                    ></div>
                  </div>

                </div>

              </div>
            ))}

          </div>

          <div className="subject-warning">
            <AlertCircle size={17} />

            <span>
              Operating Systems attendance is below 75%.
              Please improve your attendance.
            </span>
          </div>

        </div>

        {/* Upcoming Tasks */}
        <div className="academics-panel">

          <div className="academic-section-heading">
            <div>
              <h2>Upcoming Academic Activities</h2>
              <p>Assignments and examination deadlines</p>
            </div>

            <CalendarDays size={20} />
          </div>

          <div className="academic-task-list">

            {upcomingTasks.map((task) => (
              <div className="academic-task" key={task.title}>

                <div className="task-icon">
                  <FileText size={19} />
                </div>

                <div className="task-details">
                  <strong>{task.title}</strong>

                  <span>
                    {task.subject} · {task.date}
                  </span>
                </div>

                <span
                  className={`task-status ${task.status.toLowerCase()}`}
                >
                  {task.status}
                </span>

              </div>
            ))}

          </div>

          <div className="academic-info-note">
            <Users size={17} />

            <span>
              Contact your faculty for assignment-related queries.
            </span>
          </div>

        </div>

      </section>

      {/* Footer */}
      <footer className="academics-footer">
        <GraduationCap size={16} />

        <span>
          Sri Venkateswara Engineering College · Academic Management
        </span>
      </footer>

    </div>
  );
}

export default Academics;
