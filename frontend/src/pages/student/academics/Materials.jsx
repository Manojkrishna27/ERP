
import { useMemo, useState } from "react";

import {
  BookOpen,
  BookMarked,
  FileText,
  FileImage,
  Presentation,
  Search,
  Download,
  CalendarDays,
  UserRound,
  ChevronDown,
  ChevronUp,
  X,
  GraduationCap,
  FolderOpen,
} from "lucide-react";

import "./Materials.css";

// Sample subject data
const subjectData = [
  {
    code: "CS3491",
    name: "Computer Networks",
    faculty: "Dr. Kumar",
    units: [
      {
        title: "Unit 1 - Introduction to Networks",
        topics: [
          "Introduction to Computer Networks",
          "Network Hardware and Software",
          "OSI Reference Model",
          "TCP/IP Protocol Suite",
          "Network Topologies",
        ],
      },
      {
        title: "Unit 2 - Data Link Layer",
        topics: [
          "Data Link Layer Design Issues",
          "Error Detection and Correction",
          "Elementary Data Link Protocols",
          "Sliding Window Protocols",
        ],
      },
      {
        title: "Unit 3 - Network Layer",
        topics: [
          "Network Layer Design Issues",
          "Routing Algorithms",
          "IP Addressing",
          "IPv4 and IPv6",
        ],
      },
      {
        title: "Unit 4 - Transport Layer",
        topics: [
          "Transport Services",
          "UDP Protocol",
          "TCP Protocol",
          "Congestion Control",
        ],
      },
      {
        title: "Unit 5 - Application Layer",
        topics: [
          "DNS",
          "Electronic Mail",
          "World Wide Web",
          "HTTP and HTTPS",
        ],
      },
    ],
  },
  {
    code: "CS3492",
    name: "Database Management Systems",
    faculty: "Prof. Priya",
    units: [
      {
        title: "Unit 1 - Database Concepts",
        topics: [
          "Introduction to DBMS",
          "Database Architecture",
          "Data Models",
          "Entity Relationship Model",
        ],
      },
      {
        title: "Unit 2 - Relational Model",
        topics: [
          "Relational Database Concepts",
          "Relational Algebra",
          "SQL Fundamentals",
          "Integrity Constraints",
        ],
      },
      {
        title: "Unit 3 - Database Design",
        topics: [
          "Functional Dependencies",
          "Normalization",
          "First, Second and Third Normal Forms",
        ],
      },
    ],
  },
  {
    code: "CS3493",
    name: "Operating Systems",
    faculty: "Dr. Ravi",
    units: [
      {
        title: "Unit 1 - Operating System Basics",
        topics: [
          "Introduction to Operating Systems",
          "Operating System Structures",
          "System Calls",
          "Operating System Services",
        ],
      },
      {
        title: "Unit 2 - Process Management",
        topics: [
          "Process Concepts",
          "Process Scheduling",
          "Interprocess Communication",
          "Threads",
        ],
      },
      {
        title: "Unit 3 - Process Synchronization",
        topics: [
          "Critical Section Problem",
          "Semaphores",
          "Monitors",
          "Deadlocks",
        ],
      },
    ],
  },
];

// Sample study materials
const materialData = [
  {
    id: 1,
    subject: "CS3491",
    title: "Introduction to Computer Networks",
    unit: "Unit 1",
    type: "PDF",
    size: "2.4 MB",
    date: "20 Nov 2026",
    faculty: "Dr. Kumar",
  },
  {
    id: 2,
    subject: "CS3491",
    title: "OSI Model - Lecture Slides",
    unit: "Unit 1",
    type: "PPT",
    size: "4.1 MB",
    date: "21 Nov 2026",
    faculty: "Dr. Kumar",
  },
  {
    id: 3,
    subject: "CS3491",
    title: "Data Link Layer Notes",
    unit: "Unit 2",
    type: "PDF",
    size: "1.8 MB",
    date: "23 Nov 2026",
    faculty: "Dr. Kumar",
  },
  {
    id: 4,
    subject: "CS3492",
    title: "DBMS Introduction Notes",
    unit: "Unit 1",
    type: "PDF",
    size: "3.2 MB",
    date: "18 Nov 2026",
    faculty: "Prof. Priya",
  },
  {
    id: 5,
    subject: "CS3492",
    title: "Database Architecture Slides",
    unit: "Unit 1",
    type: "PPT",
    size: "2.7 MB",
    date: "22 Nov 2026",
    faculty: "Prof. Priya",
  },
  {
    id: 6,
    subject: "CS3493",
    title: "Process Management Notes",
    unit: "Unit 2",
    type: "PDF",
    size: "1.5 MB",
    date: "24 Nov 2026",
    faculty: "Dr. Ravi",
  },
];

function Materials() {
  const [selectedSubject, setSelectedSubject] = useState("CS3491");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState("All");
  const [expandedUnit, setExpandedUnit] = useState(0);
  const [selectedMaterial, setSelectedMaterial] = useState(null);

  const currentSubject = subjectData.find(
    (subject) => subject.code === selectedSubject
  );

  const filteredMaterials = useMemo(() => {
    return materialData.filter((material) => {
      const matchesSubject = material.subject === selectedSubject;

      const matchesSearch =
        material.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        material.unit.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesType =
        selectedType === "All" || material.type === selectedType;

      return matchesSubject && matchesSearch && matchesType;
    });
  }, [selectedSubject, searchTerm, selectedType]);

  const getMaterialIcon = (type) => {
    if (type === "PPT") return Presentation;
    if (type === "DOC") return FileText;
    return FileImage;
  };

  const getMaterialColor = (type) => {
    if (type === "PPT") return "ppt";
    if (type === "DOC") return "doc";
    return "pdf";
  };

  return (
    <div className="materials-page">

      {/* Header */}
      <section className="materials-header">
        <div>
          <span className="materials-eyebrow">
            STUDENT PORTAL / ACADEMICS / MATERIALS
          </span>

          <h1>Syllabus & Study Materials</h1>

          <p>
            Explore your subject syllabus, lecture notes and learning resources.
          </p>
        </div>

        <div className="materials-header-icon">
          <BookMarked size={30} />
        </div>
      </section>

      {/* Summary */}
      <section className="materials-summary">

        <div className="materials-summary-card">
          <div className="materials-summary-icon blue">
            <BookOpen size={22} />
          </div>
          <div>
            <span>Available Subjects</span>
            <h2>{subjectData.length}</h2>
          </div>
        </div>

        <div className="materials-summary-card">
          <div className="materials-summary-icon purple">
            <FolderOpen size={22} />
          </div>
          <div>
            <span>Study Materials</span>
            <h2>{materialData.length}</h2>
          </div>
        </div>

        <div className="materials-summary-card">
          <div className="materials-summary-icon green">
            <BookMarked size={22} />
          </div>
          <div>
            <span>Syllabus Units</span>
            <h2>
              {subjectData.reduce(
                (total, subject) => total + subject.units.length,
                0
              )}
            </h2>
          </div>
        </div>

      </section>

      {/* Subject Selection */}
      <section className="materials-subject-section">

        <div className="materials-section-heading">
          <div>
            <h2>Select Subject</h2>
            <p>Choose a subject to view its syllabus and materials.</p>
          </div>
        </div>

        <div className="materials-subject-list">

          {subjectData.map((subject) => (
            <button
              key={subject.code}
              className={`materials-subject-card ${
                selectedSubject === subject.code ? "selected" : ""
              }`}
              onClick={() => {
                setSelectedSubject(subject.code);
                setExpandedUnit(0);
                setSearchTerm("");
                setSelectedType("All");
              }}
            >
              <div className="materials-subject-icon">
                <BookOpen size={21} />
              </div>

              <div>
                <strong>{subject.name}</strong>
                <span>{subject.code}</span>
              </div>

              {selectedSubject === subject.code && (
                <span className="subject-selected-indicator">Selected</span>
              )}
            </button>
          ))}

        </div>

      </section>

      {/* Selected Subject Details */}
      {currentSubject && (
        <section className="materials-content-grid">

          {/* Syllabus */}
          <div className="materials-panel syllabus-panel">

            <div className="materials-section-heading">
              <div>
                <h2>Subject Syllabus</h2>
                <p>{currentSubject.name}</p>
              </div>

              <BookMarked size={21} />
            </div>

            <div className="syllabus-subject-info">
              <div>
                <span>Subject Code</span>
                <strong>{currentSubject.code}</strong>
              </div>

              <div>
                <span>Faculty</span>
                <strong>{currentSubject.faculty}</strong>
              </div>
            </div>

            <div className="syllabus-unit-list">

              {currentSubject.units.map((unit, index) => (
                <div className="syllabus-unit" key={unit.title}>

                  <button
                    className="syllabus-unit-header"
                    onClick={() =>
                      setExpandedUnit(
                        expandedUnit === index ? -1 : index
                      )
                    }
                  >
                    <div className="unit-heading">
                      <span className="unit-number">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <strong>{unit.title}</strong>
                    </div>

                    {expandedUnit === index ? (
                      <ChevronUp size={19} />
                    ) : (
                      <ChevronDown size={19} />
                    )}
                  </button>

                  {expandedUnit === index && (
                    <div className="syllabus-topics">

                      {unit.topics.map((topic, topicIndex) => (
                        <div className="syllabus-topic" key={topicIndex}>
                          <span>{topicIndex + 1}</span>
                          <p>{topic}</p>
                        </div>
                      ))}

                    </div>
                  )}

                </div>
              ))}

            </div>

            <div className="materials-note">
              <GraduationCap size={18} />
              <span>
                Refer to your department for the official approved syllabus.
              </span>
            </div>

          </div>

          {/* Study Materials */}
          <div className="materials-panel study-materials-panel">

            <div className="materials-section-heading">
              <div>
                <h2>Study Materials</h2>
                <p>Lecture notes and subject resources</p>
              </div>

              <FolderOpen size={21} />
            </div>

            {/* Search */}
            <div className="materials-search">
              <Search size={18} />

              <input
                type="text"
                placeholder="Search study materials..."
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
              />
            </div>

            {/* Filters */}
            <div className="materials-filter">

              {["All", "PDF", "PPT", "DOC"].map((type) => (
                <button
                  key={type}
                  className={
                    selectedType === type ? "active-filter" : ""
                  }
                  onClick={() => setSelectedType(type)}
                >
                  {type}
                </button>
              ))}

            </div>

            {/* Material List */}
            <div className="material-list">

              {filteredMaterials.length > 0 ? (
                filteredMaterials.map((material) => {
                  const Icon = getMaterialIcon(material.type);

                  return (
                    <div className="material-card" key={material.id}>

                      <div
                        className={`material-file-icon ${getMaterialColor(
                          material.type
                        )}`}
                      >
                        <Icon size={23} />
                      </div>

                      <div className="material-details">
                        <strong>{material.title}</strong>

                        <span>
                          {material.unit} · {material.type} · {material.size}
                        </span>

                        <div className="material-meta">
                          <span>
                            <UserRound size={13} />
                            {material.faculty}
                          </span>

                          <span>
                            <CalendarDays size={13} />
                            {material.date}
                          </span>
                        </div>
                      </div>

                      <button
                        className="material-view-button"
                        title="View material details"
                        onClick={() => setSelectedMaterial(material)}
                      >
                        <FileText size={17} />
                      </button>

                    </div>
                  );
                })
              ) : (
                <div className="materials-empty">
                  <FolderOpen size={35} />
                  <strong>No materials found</strong>
                  <p>Try another search or file type.</p>
                </div>
              )}

            </div>

            <div className="materials-sample-note">
              <span>Sample data</span>
              Material downloads will be connected when backend file storage
              is implemented.
            </div>

          </div>

        </section>
      )}

      {/* Material Details Modal */}
      {selectedMaterial && (
        <div
          className="material-modal-overlay"
          onClick={() => setSelectedMaterial(null)}
        >
          <div
            className="material-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="material-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="material-modal-header">
              <div>
                <span>STUDY RESOURCE</span>
                <h2 id="material-modal-title">Material Details</h2>
              </div>

              <button
                className="material-modal-close"
                onClick={() => setSelectedMaterial(null)}
                aria-label="Close material details"
              >
                <X size={21} />
              </button>
            </div>

            <div className="material-modal-content">

              <div className="material-modal-file">
                <FileText size={30} />
              </div>

              <h3>{selectedMaterial.title}</h3>

              <p>{currentSubject.name}</p>

              <div className="material-detail-row">
                <span>Subject Code</span>
                <strong>{selectedMaterial.subject}</strong>
              </div>

              <div className="material-detail-row">
                <span>Unit</span>
                <strong>{selectedMaterial.unit}</strong>
              </div>

              <div className="material-detail-row">
                <span>File Type</span>
                <strong>{selectedMaterial.type}</strong>
              </div>

              <div className="material-detail-row">
                <span>File Size</span>
                <strong>{selectedMaterial.size}</strong>
              </div>

              <div className="material-detail-row">
                <span>Uploaded By</span>
                <strong>{selectedMaterial.faculty}</strong>
              </div>

              <div className="material-detail-row">
                <span>Upload Date</span>
                <strong>{selectedMaterial.date}</strong>
              </div>

              <div className="material-download-notice">
                <Download size={18} />
                <span>
                  File download will be available after backend storage
                  integration.
                </span>
              </div>

            </div>

            <button
              className="material-modal-done"
              onClick={() => setSelectedMaterial(null)}
            >
              Close
            </button>

          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="materials-footer">
        <GraduationCap size={16} />
        <span>
          Sri Venkateswara Engineering College · Academic Resources
        </span>
      </footer>

    </div>
  );
}

export default Materials;
