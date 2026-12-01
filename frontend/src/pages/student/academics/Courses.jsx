
import { useState } from "react";
import {
  BookOpen,
  Search,
  GraduationCap,
  UserRound,
  Award,
  X,
} from "lucide-react";
import "./Courses.css";

const subjects = [
  {
    code: "CS3491",
    name: "Computer Networks",
    faculty: "Dr. Kumar",
    department: "Computer Science",
    credits: 3,
    type: "Core",
    description: "Study network architecture, communication protocols, routing and network security.",
    units: ["Network Fundamentals", "Data Link Layer", "Network Layer", "Transport Layer", "Application Layer"],
  },
  {
    code: "CS3492",
    name: "Database Management Systems",
    faculty: "Prof. Priya",
    department: "Computer Science",
    credits: 3,
    type: "Core",
    description: "Learn database design, SQL, relational models, normalization and transaction management.",
    units: ["Database Concepts", "Relational Model", "SQL", "Normalization", "Transactions"],
  },
  {
    code: "CS3493",
    name: "Operating Systems",
    faculty: "Dr. Ravi",
    department: "Computer Science",
    credits: 4,
    type: "Core",
    description: "Understand process management, memory management, file systems and operating system concepts.",
    units: ["Introduction to OS", "Process Management", "Process Synchronization", "Memory Management", "File Systems"],
  },
  {
    code: "CS3494",
    name: "Software Engineering",
    faculty: "Prof. Divya",
    department: "Computer Science",
    credits: 3,
    type: "Core",
    description: "Explore software development processes, requirements, design, testing and project management.",
    units: ["Introduction", "Software Requirements", "Software Design", "Software Testing", "Project Management"],
  },
  {
    code: "CS3495",
    name: "Artificial Intelligence",
    faculty: "Dr. Arun",
    department: "Computer Science",
    credits: 3,
    type: "Elective",
    description: "Introduction to intelligent agents, search algorithms, knowledge representation and machine learning.",
    units: ["Introduction to AI", "Search Techniques", "Knowledge Representation", "Machine Learning", "Applications"],
  },
  {
    code: "CS3496",
    name: "Professional Elective",
    faculty: "Prof. Meena",
    department: "Computer Science",
    credits: 3,
    type: "Elective",
    description: "Explore an advanced elective subject relevant to your programme.",
    units: ["Fundamentals", "Core Concepts", "Advanced Topics", "Applications", "Case Studies"],
  },
];

function Courses() {
  const [search, setSearch] = useState("");
  const [selectedSubject, setSelectedSubject] = useState(null);

  const filteredSubjects = subjects.filter((subject) =>
    `${subject.name} ${subject.code} ${subject.faculty}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="courses-page">
      <div className="courses-header">
        <div>
          <span className="courses-eyebrow">ACADEMIC SERVICES</span>
          <h1>Courses & Subjects</h1>
          <p>Explore your semester subjects, course details and faculty.</p>
        </div>
        <div className="courses-semester">
          <GraduationCap size={19} />
          V Semester · 2026–2027
        </div>
      </div>

      <div className="courses-stats">
        <div className="course-stat">
          <BookOpen />
          <div><span>Total Subjects</span><strong>06</strong></div>
        </div>
        <div className="course-stat">
          <Award />
          <div><span>Total Credits</span><strong>19</strong></div>
        </div>
        <div className="course-stat">
          <UserRound />
          <div><span>Faculty Members</span><strong>06</strong></div>
        </div>
      </div>

      <div className="courses-toolbar">
        <div>
          <h2>Semester Subjects</h2>
          <p>Choose a subject to view its details.</p>
        </div>
        <div className="course-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search subjects..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
      </div>

      <div className="courses-grid">
        {filteredSubjects.map((subject) => (
          <button
            className="course-card"
            key={subject.code}
            onClick={() => setSelectedSubject(subject)}
          >
            <div className="course-card-top">
              <span className="course-code">{subject.code}</span>
              <span className={`course-type ${subject.type.toLowerCase()}`}>
                {subject.type}
              </span>
            </div>
            <div className="course-icon"><BookOpen size={23} /></div>
            <h3>{subject.name}</h3>
            <p>{subject.description}</p>
            <div className="course-card-info">
              <span><UserRound size={15} /> {subject.faculty}</span>
              <span><Award size={15} /> {subject.credits} Credits</span>
            </div>
            <div className="course-card-footer">View Course Details →</div>
          </button>
        ))}
      </div>

      {filteredSubjects.length === 0 && (
        <div className="courses-empty">
          No subjects found matching "{search}".
        </div>
      )}

      {selectedSubject && (
        <div className="course-modal-overlay" onClick={() => setSelectedSubject(null)}>
          <div
            className="course-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="course-modal-header">
              <div>
                <span className="courses-eyebrow">SUBJECT DETAILS</span>
                <h2>{selectedSubject.name}</h2>
                <p>{selectedSubject.code}</p>
              </div>
              <button
                className="course-modal-close"
                onClick={() => setSelectedSubject(null)}
                aria-label="Close details"
              >
                <X size={21} />
              </button>
            </div>

            <div className="course-detail-grid">
              <div><span>Faculty</span><strong>{selectedSubject.faculty}</strong></div>
              <div><span>Department</span><strong>{selectedSubject.department}</strong></div>
              <div><span>Credits</span><strong>{selectedSubject.credits}</strong></div>
              <div><span>Course Type</span><strong>{selectedSubject.type}</strong></div>
            </div>

            <div className="course-description">
              <h3>Course Description</h3>
              <p>{selectedSubject.description}</p>
            </div>

            <div className="course-units">
              <h3>Syllabus Overview</h3>
              {selectedSubject.units.map((unit, index) => (
                <div className="course-unit" key={unit}>
                  <span>UNIT {index + 1}</span>
                  <strong>{unit}</strong>
                </div>
              ))}
            </div>

            <button
              className="course-modal-done"
              onClick={() => setSelectedSubject(null)}
            >
              Close Details
            </button>
          </div>
        </div>
      )}

      <p className="courses-note">
        Sample course information for frontend development. Official course
        details will be loaded from the college database later.
      </p>
    </div>
  );
}

export default Courses;
