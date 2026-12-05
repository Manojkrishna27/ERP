// Isolated Mock Data Layer for Faculty Portal (Frontend-Only Simulation)

export const initialFacultyProfile = {
  empId: "FAC-CSE-014",
  name: "Dr. A. Meenakshi",
  initials: "AM",
  designation: "Associate Professor",
  department: "Computer Science & Engineering",
  deptCode: "CSE",
  email: "faculty@svec.edu.in",
  phone: "+91 98401 44512",
  cabin: "Block B · Room 304",
  qualification: "Ph.D. (Distributed Systems)",
  experienceYears: 11,
  academicYear: "2026 - 2027",
  semester: "Even Semester (Sem 4 / 6 / 8)",
  specialization: "Distributed Systems, Cloud Architecture & Network Security",
  joinedDate: "14 Jul 2015",
};

export const initialSubjects = [
  {
    id: "CS601",
    code: "CS601",
    name: "Distributed Systems",
    academicYear: "2026 - 2027",
    semester: "Sem 6",
    year: "III Year",
    sections: ["CSE-A", "CSE-B"],
    type: "Core Theory",
    credits: 4,
    enrolledStudents: 124,
    weeklyHours: 8,
    coverage: 72,
    syllabusUnits: [
      { unit: 1, title: "Characterization of Distributed Systems", hours: 9, completed: 9, status: "Completed", lastDate: "2026-08-18" },
      { unit: 2, title: "Interprocess Communication & RPC", hours: 9, completed: 9, status: "Completed", lastDate: "2026-09-12" },
      { unit: 3, title: "Distributed Objects & Synchronization", hours: 9, completed: 9, status: "Completed", lastDate: "2026-10-14" },
      { unit: 4, title: "Coordination, Agreement & Consensus", hours: 9, completed: 5, status: "In Progress", lastDate: "2026-11-28" },
      { unit: 5, title: "Distributed Transactions & Replication", hours: 9, completed: 0, status: "Pending", lastDate: "-" },
    ],
  },
  {
    id: "CS402",
    code: "CS402",
    name: "Design & Analysis of Algorithms",
    academicYear: "2026 - 2027",
    semester: "Sem 4",
    year: "II Year",
    sections: ["CSE-A"],
    type: "Core Theory",
    credits: 4,
    enrolledStudents: 62,
    weeklyHours: 4,
    coverage: 64,
    syllabusUnits: [
      { unit: 1, title: "Asymptotic Analysis & Recurrences", hours: 9, completed: 9, status: "Completed", lastDate: "2026-08-22" },
      { unit: 2, title: "Divide and Conquer & Greedy Method", hours: 9, completed: 9, status: "Completed", lastDate: "2026-09-25" },
      { unit: 3, title: "Dynamic Programming", hours: 10, completed: 8, status: "In Progress", lastDate: "2026-11-26" },
      { unit: 4, title: "Backtracking & Branch and Bound", hours: 9, completed: 0, status: "Pending", lastDate: "-" },
      { unit: 5, title: "NP-Completeness & Approximation", hours: 8, completed: 0, status: "Pending", lastDate: "-" },
    ],
  },
  {
    id: "CS608L",
    code: "CS608L",
    name: "Cloud & Distributed Lab",
    academicYear: "2026 - 2027",
    semester: "Sem 6",
    year: "III Year",
    sections: ["CSE-A"],
    type: "Laboratory",
    credits: 2,
    enrolledStudents: 62,
    weeklyHours: 4,
    coverage: 80,
    syllabusUnits: [
      { unit: 1, title: "Socket Programming & Multi-threading", hours: 6, completed: 6, status: "Completed", lastDate: "2026-08-30" },
      { unit: 2, title: "RMI & gRPC Microservices", hours: 6, completed: 6, status: "Completed", lastDate: "2026-09-28" },
      { unit: 3, title: "Docker Containers & Kubernetes Pods", hours: 6, completed: 6, status: "Completed", lastDate: "2026-10-30" },
      { unit: 4, title: "MapReduce & Spark Job Execution", hours: 6, completed: 4, status: "In Progress", lastDate: "2026-11-27" },
    ],
  },
];

export const initialClasses = [
  {
    id: "CLS-3A",
    className: "III Year B.E. CSE - A",
    department: "Computer Science & Engineering",
    academicYear: "2026 - 2027",
    semester: "Sem 6",
    section: "CSE-A",
    strength: 62,
    subjects: ["CS601 - Distributed Systems", "CS608L - Cloud & Distributed Lab"],
    avgAttendance: 86.4,
    classAdvisor: "Dr. A. Meenakshi",
  },
  {
    id: "CLS-3B",
    className: "III Year B.E. CSE - B",
    department: "Computer Science & Engineering",
    academicYear: "2026 - 2027",
    semester: "Sem 6",
    section: "CSE-B",
    strength: 62,
    subjects: ["CS601 - Distributed Systems"],
    avgAttendance: 83.1,
    classAdvisor: "Prof. R. Vignesh",
  },
  {
    id: "CLS-2A",
    className: "II Year B.E. CSE - A",
    department: "Computer Science & Engineering",
    academicYear: "2026 - 2027",
    semester: "Sem 4",
    year: "II Year",
    section: "CSE-A",
    strength: 62,
    subjects: ["CS402 - Design & Analysis of Algorithms"],
    avgAttendance: 88.9,
    classAdvisor: "Dr. S. Gayathri",
  },
];

export const initialStudents = [
  { id: "STU-01", regNo: "24CSE001", name: "Aarav Krishnan", department: "CSE", year: "III Year", semester: "Sem 6", section: "CSE-A", subjects: ["CS601", "CS608L"], attendance: 92, totalClasses: 48, attendedClasses: 44, cgpa: 8.9, status: "Good", isAdvisee: true, email: "aarav.k@svec.edu.in", phone: "+91 98765 11001" },
  { id: "STU-02", regNo: "24CSE004", name: "Bhavya Nair", department: "CSE", year: "III Year", semester: "Sem 6", section: "CSE-A", subjects: ["CS601", "CS608L"], attendance: 85, totalClasses: 48, attendedClasses: 41, cgpa: 8.4, status: "Good", isAdvisee: true, email: "bhavya.n@svec.edu.in", phone: "+91 98765 11004" },
  { id: "STU-03", regNo: "24CSE009", name: "Charan Reddy", department: "CSE", year: "III Year", semester: "Sem 6", section: "CSE-A", subjects: ["CS601", "CS608L"], attendance: 68, totalClasses: 48, attendedClasses: 33, cgpa: 6.7, status: "Shortage", isAdvisee: true, email: "charan.r@svec.edu.in", phone: "+91 98765 11009" },
  { id: "STU-04", regNo: "24CSE015", name: "Divya Bharathi", department: "CSE", year: "III Year", semester: "Sem 6", section: "CSE-A", subjects: ["CS601", "CS608L"], attendance: 74, totalClasses: 48, attendedClasses: 35, cgpa: 7.5, status: "Borderline", isAdvisee: true, email: "divya.b@svec.edu.in", phone: "+91 98765 11015" },
  { id: "STU-05", regNo: "24CSE022", name: "Eshwar Prasad", department: "CSE", year: "III Year", semester: "Sem 6", section: "CSE-A", subjects: ["CS601", "CS608L"], attendance: 96, totalClasses: 48, attendedClasses: 46, cgpa: 9.3, status: "Good", isAdvisee: false, email: "eshwar.p@svec.edu.in", phone: "+91 98765 11022" },
  { id: "STU-06", regNo: "24CSE065", name: "Farhan Ahmed", department: "CSE", year: "III Year", semester: "Sem 6", section: "CSE-B", subjects: ["CS601"], attendance: 71, totalClasses: 45, attendedClasses: 32, cgpa: 7.1, status: "Shortage", isAdvisee: true, email: "farhan.a@svec.edu.in", phone: "+91 98765 11065" },
  { id: "STU-07", regNo: "24CSE072", name: "Gowri Shankar", department: "CSE", year: "III Year", semester: "Sem 6", section: "CSE-B", subjects: ["CS601"], attendance: 89, totalClasses: 45, attendedClasses: 40, cgpa: 8.6, status: "Good", isAdvisee: false, email: "gowri.s@svec.edu.in", phone: "+91 98765 11072" },
  { id: "STU-08", regNo: "24CSE081", name: "Harini Devi", department: "CSE", year: "III Year", semester: "Sem 6", section: "CSE-B", subjects: ["CS601"], attendance: 64, totalClasses: 45, attendedClasses: 29, cgpa: 6.3, status: "Shortage", isAdvisee: true, email: "harini.d@svec.edu.in", phone: "+91 98765 11081" },
  { id: "STU-09", regNo: "25CSE012", name: "Ishaan Verma", department: "CSE", year: "II Year", semester: "Sem 4", section: "CSE-A", subjects: ["CS402"], attendance: 91, totalClasses: 42, attendedClasses: 38, cgpa: 8.8, status: "Good", isAdvisee: false, email: "ishaan.v@svec.edu.in", phone: "+91 98765 12012" },
  { id: "STU-10", regNo: "25CSE019", name: "Janani Suresh", department: "CSE", year: "II Year", semester: "Sem 4", section: "CSE-A", subjects: ["CS402"], attendance: 77, totalClasses: 42, attendedClasses: 32, cgpa: 7.8, status: "Borderline", isAdvisee: false, email: "janani.s@svec.edu.in", phone: "+91 98765 12019" },
  { id: "STU-11", regNo: "25CSE028", name: "Karthik Subramanian", department: "CSE", year: "II Year", semester: "Sem 4", section: "CSE-A", subjects: ["CS402"], attendance: 70, totalClasses: 42, attendedClasses: 29, cgpa: 6.9, status: "Shortage", isAdvisee: false, email: "karthik.s@svec.edu.in", phone: "+91 98765 12028" },
  { id: "STU-12", regNo: "25CSE034", name: "Lavanya Mohan", department: "CSE", year: "II Year", semester: "Sem 4", section: "CSE-A", subjects: ["CS402"], attendance: 94, totalClasses: 42, attendedClasses: 39, cgpa: 9.1, status: "Good", isAdvisee: false, email: "lavanya.m@svec.edu.in", phone: "+91 98765 12034" },
];

export const initialTimetable = [
  { id: "TT-1", day: "Monday", period: 1, startTime: "09:00 AM", endTime: "09:50 AM", subjectCode: "CS601", subject: "Distributed Systems", className: "III Year CSE", section: "CSE-A", room: "LH-301", status: "Completed", attendanceMarked: true },
  { id: "TT-2", day: "Monday", period: 2, startTime: "09:50 AM", endTime: "10:40 AM", subjectCode: "CS402", subject: "Design & Analysis of Algorithms", className: "II Year CSE", section: "CSE-A", room: "LH-204", status: "Current", attendanceMarked: false },
  { id: "TT-3", day: "Monday", period: 4, startTime: "11:45 AM", endTime: "12:35 PM", subjectCode: "CS601", subject: "Distributed Systems", className: "III Year CSE", section: "CSE-B", room: "LH-302", status: "Upcoming", attendanceMarked: false },
  { id: "TT-4", day: "Monday", period: 6, startTime: "02:00 PM", endTime: "03:40 PM", subjectCode: "CS608L", subject: "Cloud & Distributed Lab", className: "III Year CSE", section: "CSE-A", room: "Cloud Lab 2", status: "Upcoming", attendanceMarked: false },
  { id: "TT-5", day: "Tuesday", period: 2, startTime: "09:50 AM", endTime: "10:40 AM", subjectCode: "CS601", subject: "Distributed Systems", className: "III Year CSE", section: "CSE-B", room: "LH-302", status: "Upcoming", attendanceMarked: false },
  { id: "TT-6", day: "Tuesday", period: 3, startTime: "10:55 AM", endTime: "11:45 AM", subjectCode: "CS402", subject: "Design & Analysis of Algorithms", className: "II Year CSE", section: "CSE-A", room: "LH-204", status: "Upcoming", attendanceMarked: false },
  { id: "TT-7", day: "Wednesday", period: 1, startTime: "09:00 AM", endTime: "09:50 AM", subjectCode: "CS601", subject: "Distributed Systems", className: "III Year CSE", section: "CSE-A", room: "LH-301", status: "Upcoming", attendanceMarked: false },
  { id: "TT-8", day: "Wednesday", period: 5, startTime: "01:15 PM", endTime: "02:05 PM", subjectCode: "CS402", subject: "Design & Analysis of Algorithms", className: "II Year CSE", section: "CSE-A", room: "LH-204", status: "Upcoming", attendanceMarked: false },
  { id: "TT-9", day: "Thursday", period: 2, startTime: "09:50 AM", endTime: "10:40 AM", subjectCode: "CS601", subject: "Distributed Systems", className: "III Year CSE", section: "CSE-A", room: "LH-301", status: "Upcoming", attendanceMarked: false },
  { id: "TT-10", day: "Thursday", period: 6, startTime: "02:00 PM", endTime: "03:40 PM", subjectCode: "CS608L", subject: "Cloud & Distributed Lab", className: "III Year CSE", section: "CSE-A", room: "Cloud Lab 2", status: "Upcoming", attendanceMarked: false },
  { id: "TT-11", day: "Friday", period: 3, startTime: "10:55 AM", endTime: "11:45 AM", subjectCode: "CS601", subject: "Distributed Systems", className: "III Year CSE", section: "CSE-B", room: "LH-302", status: "Upcoming", attendanceMarked: false },
  { id: "TT-12", day: "Friday", period: 4, startTime: "11:45 AM", endTime: "12:35 PM", subjectCode: "CS402", subject: "Design & Analysis of Algorithms", className: "II Year CSE", section: "CSE-A", room: "LH-204", status: "Upcoming", attendanceMarked: false },
];

export const initialCalendarEvents = [
  { id: "CAL-1", title: "CIA-2 Internal Examination Begins", date: "2026-12-10", category: "Examination", description: "Centralized CIA-2 schedule for Sem 4 & Sem 6." },
  { id: "CAL-2", title: "Raft Consensus Lab Assignment Due", date: "2026-12-08", category: "Assignment", description: "Submission deadline for CS601 Assignment 2." },
  { id: "CAL-3", title: "CSE Department Academic Review Meeting", date: "2026-12-07", category: "Department Event", description: "HOD-led syllabus and CIA readiness review in Conference Hall B-301." },
  { id: "CAL-4", title: "National Tech Symposium - SVEC", date: "2026-12-16", category: "Academic Activity", description: "Annual department technical symposium and paper presentations." },
  { id: "CAL-5", title: "Winter Break / Public Holiday", date: "2026-12-25", category: "Holiday", description: "Christmas Holiday — Institution closed." },
];

export const initialMaterials = [
  { id: "MAT-1", title: "Unit 3: Lamport Clocks & Vector Timestamps", subjectCode: "CS601", className: "III Year CSE-A & B", category: "Lecture Notes (PDF)", description: "Detailed derivations and clock synchronization examples.", uploadDate: "2026-11-18", fileName: "CS601_Unit3_Clocks.pdf", visibility: "Published", unit: "Unit 3" },
  { id: "MAT-2", title: "Paxos & Raft Consensus Slides", subjectCode: "CS601", className: "III Year CSE-A & B", category: "Presentation (PPTX)", description: "Visual walkthrough of leader election and log replication.", uploadDate: "2026-11-26", fileName: "Raft_Consensus_Deck.pptx", visibility: "Published", unit: "Unit 4" },
  { id: "MAT-3", title: "Dynamic Programming Problem Set", subjectCode: "CS402", className: "II Year CSE-A", category: "Notes", description: "Knapsack, Matrix Chain Multiplication & LCS solved problems.", uploadDate: "2026-11-24", fileName: "CS402_DP_Worksheet.pdf", visibility: "Published", unit: "Unit 3" },
  { id: "MAT-4", title: "Kubernetes Official Interactive Tutorial", subjectCode: "CS608L", className: "III Year CSE-A", category: "External Link", description: "https://kubernetes.io/docs/tutorials/ — reference for Lab Exp 6.", uploadDate: "2026-11-20", fileName: "kubernetes.io/docs", visibility: "Published", unit: "Unit 3" },
];

export const initialAnnouncements = [
  { id: "ANN-1", title: "CIA-2 Portion & Question Pattern", subjectCode: "CS601", targetClass: "III Year", targetSection: "CSE-A & CSE-B", category: "Examination", priority: "Urgent", publishDate: "2026-12-04", status: "Published", description: "CIA-2 will cover Units 3 and 4 (50 Marks, 90 Minutes). Prepare Lamport Clocks and Raft Consensus." },
  { id: "ANN-2", title: "Cloud Lab Record Submission", subjectCode: "CS608L", targetClass: "III Year", targetSection: "CSE-A", category: "Assignment", priority: "Important", publishDate: "2026-12-03", status: "Published", description: "Bring completed Docker & Kubernetes lab observations for verification on Monday afternoon." },
  { id: "ANN-3", title: "Extra Remedial Session on Dynamic Programming", subjectCode: "CS402", targetClass: "II Year", targetSection: "CSE-A", category: "Academic", priority: "General", publishDate: "2026-12-06", status: "Draft", description: "Optional problem-solving session scheduled for Saturday 10:00 AM in LH-204." },
];

export const initialAssignments = [
  { id: "ASG-1", title: "Vector Clocks & Distributed Mutual Exclusion", subjectCode: "CS601", className: "III Year", section: "CSE-A", assignedDate: "2026-11-15", dueDate: "2026-12-08", maxMarks: 20, totalStudents: 62, submittedCount: 54, evaluatedCount: 42, status: "Active", description: "Implement Ricart-Agrawala distributed mutual exclusion algorithm and submit report." },
  { id: "ASG-2", title: "DP Optimization & Memoization Lab Sheet", subjectCode: "CS402", className: "II Year", section: "CSE-A", assignedDate: "2026-11-20", dueDate: "2026-12-12", maxMarks: 20, totalStudents: 62, submittedCount: 38, evaluatedCount: 18, status: "Active", description: "Solve 5 DP optimization problems with time & space complexity proofs." },
  { id: "ASG-3", title: "gRPC Microservice Containerization", subjectCode: "CS608L", className: "III Year", section: "CSE-A", assignedDate: "2026-10-25", dueDate: "2026-11-22", maxMarks: 25, totalStudents: 62, submittedCount: 60, evaluatedCount: 60, status: "Completed", description: "Build and containerize a 2-service gRPC application using Docker Compose." },
  { id: "ASG-4", title: "RPC Fault Tolerance Case Study", subjectCode: "CS601", className: "III Year", section: "CSE-B", assignedDate: "2026-11-01", dueDate: "2026-11-28", maxMarks: 20, totalStudents: 62, submittedCount: 51, evaluatedCount: 30, status: "Overdue", description: "Analyze at-least-once vs exactly-once semantics in modern RPC frameworks." },
  { id: "ASG-5", title: "Two-Phase Commit Protocol Simulation", subjectCode: "CS601", className: "III Year", section: "CSE-A", assignedDate: "2026-12-10", dueDate: "2026-12-22", maxMarks: 25, totalStudents: 62, submittedCount: 0, evaluatedCount: 0, status: "Upcoming", description: "Simulate coordinator failure recovery in 2PC." },
];

export const initialSubmissions = [
  { id: "SUB-1", assignmentId: "ASG-1", assignmentTitle: "Vector Clocks & Distributed Mutual Exclusion", regNo: "24CSE001", studentName: "Aarav Krishnan", submittedDate: "2026-12-01", fileName: "Aarav_ASG1.pdf", status: "Evaluated", marks: 19, maxMarks: 20, late: false, feedback: "Clean implementation and clear state diagrams." },
  { id: "SUB-2", assignmentId: "ASG-1", assignmentTitle: "Vector Clocks & Distributed Mutual Exclusion", regNo: "24CSE004", studentName: "Bhavya Nair", submittedDate: "2026-12-02", fileName: "Bhavya_ASG1.pdf", status: "Pending", marks: "", maxMarks: 20, late: false, feedback: "" },
  { id: "SUB-3", assignmentId: "ASG-1", assignmentTitle: "Vector Clocks & Distributed Mutual Exclusion", regNo: "24CSE009", studentName: "Charan Reddy", submittedDate: "2026-12-09", fileName: "Charan_ASG1_late.pdf", status: "Pending", marks: "", maxMarks: 20, late: true, feedback: "" },
  { id: "SUB-4", assignmentId: "ASG-2", assignmentTitle: "DP Optimization & Memoization Lab Sheet", regNo: "25CSE012", studentName: "Ishaan Verma", submittedDate: "2026-11-29", fileName: "Ishaan_DP.pdf", status: "Evaluated", marks: 18, maxMarks: 20, late: false, feedback: "Good recurrence derivations." },
  { id: "SUB-5", assignmentId: "ASG-2", assignmentTitle: "DP Optimization & Memoization Lab Sheet", regNo: "25CSE019", studentName: "Janani Suresh", submittedDate: "2026-12-03", fileName: "Janani_DP.pdf", status: "Pending", marks: "", maxMarks: 20, late: false, feedback: "" },
];

export const initialAttendanceHistory = [
  { id: "ATT-1", date: "2026-12-05", subjectCode: "CS601", className: "III Year CSE", section: "CSE-A", total: 62, present: 57, absent: 5, status: "Submitted" },
  { id: "ATT-2", date: "2026-12-04", subjectCode: "CS601", className: "III Year CSE", section: "CSE-B", total: 62, present: 52, absent: 10, status: "Submitted" },
  { id: "ATT-3", date: "2026-12-04", subjectCode: "CS402", className: "II Year CSE", section: "CSE-A", total: 62, present: 58, absent: 4, status: "Submitted" },
  { id: "ATT-4", date: "2026-12-03", subjectCode: "CS608L", className: "III Year CSE", section: "CSE-A", total: 62, present: 59, absent: 3, status: "Submitted" },
  { id: "ATT-5", date: "2026-12-02", subjectCode: "CS601", className: "III Year CSE", section: "CSE-A", total: 62, present: 55, absent: 7, status: "Submitted" },
];

export const initialAttendanceCorrections = [
  { id: "COR-1", date: "2026-12-02", subjectCode: "CS601", section: "CSE-A", studentRegNo: "24CSE015", studentName: "Divya Bharathi", reason: "Marked absent by oversight; student was present in LH-301.", status: "Pending HOD Approval", submittedDate: "2026-12-03" },
  { id: "COR-2", date: "2026-11-28", subjectCode: "CS601", section: "CSE-B", studentRegNo: "24CSE065", studentName: "Farhan Ahmed", reason: "Participated in Inter-College Hackathon (OD Approved).", status: "Approved", submittedDate: "2026-11-29", hodRemark: "Verified OD certificate — updated." },
];

export const initialAssessments = [
  { id: "ASM-1", title: "CIA-1: Distributed Systems", subjectCode: "CS601", className: "III Year", section: "CSE-A", type: "Internal Assessment", maxMarks: 50, examDate: "2026-10-18", deadline: "2026-10-25", marksStatus: "Approved by HOD", avgMarks: 39.4 },
  { id: "ASM-2", title: "CIA-2: Distributed Systems", subjectCode: "CS601", className: "III Year", section: "CSE-A", type: "Internal Assessment", maxMarks: 50, examDate: "2026-12-10", deadline: "2026-12-17", marksStatus: "Draft", avgMarks: 0 },
  { id: "ASM-3", title: "Quiz 1: Consensus & Time", subjectCode: "CS601", className: "III Year", section: "CSE-B", type: "Quiz", maxMarks: 20, examDate: "2026-11-12", deadline: "2026-11-16", marksStatus: "Submitted to HOD", avgMarks: 15.8 },
  { id: "ASM-4", title: "Class Test 1: Divide & Conquer", subjectCode: "CS402", className: "II Year", section: "CSE-A", type: "Class Test", maxMarks: 25, examDate: "2026-10-28", deadline: "2026-11-02", marksStatus: "Approved by HOD", avgMarks: 20.1 },
  { id: "ASM-5", title: "Practical Evaluation: Microservices", subjectCode: "CS608L", className: "III Year", section: "CSE-A", type: "Practical", maxMarks: 50, examDate: "2026-11-25", deadline: "2026-12-06", marksStatus: "Pending Entry", avgMarks: 0 },
];

export const initialMarksEntries = [
  { id: "MK-1", assessmentId: "ASM-1", regNo: "24CSE001", name: "Aarav Krishnan", section: "CSE-A", maxMarks: 50, obtained: 46, remarks: "Excellent" },
  { id: "MK-2", assessmentId: "ASM-1", regNo: "24CSE004", name: "Bhavya Nair", section: "CSE-A", maxMarks: 50, obtained: 41, remarks: "Good" },
  { id: "MK-3", assessmentId: "ASM-1", regNo: "24CSE009", name: "Charan Reddy", section: "CSE-A", maxMarks: 50, obtained: 24, remarks: "Needs remedial" },
  { id: "MK-4", assessmentId: "ASM-1", regNo: "24CSE015", name: "Divya Bharathi", section: "CSE-A", maxMarks: 50, obtained: 36, remarks: "Satisfactory" },
  { id: "MK-5", assessmentId: "ASM-1", regNo: "24CSE022", name: "Eshwar Prasad", section: "CSE-A", maxMarks: 50, obtained: 48, remarks: "Top scorer" },
  { id: "MK-6", assessmentId: "ASM-2", regNo: "24CSE001", name: "Aarav Krishnan", section: "CSE-A", maxMarks: 50, obtained: 44, remarks: "" },
  { id: "MK-7", assessmentId: "ASM-2", regNo: "24CSE004", name: "Bhavya Nair", section: "CSE-A", maxMarks: 50, obtained: 39, remarks: "" },
  { id: "MK-8", assessmentId: "ASM-2", regNo: "24CSE009", name: "Charan Reddy", section: "CSE-A", maxMarks: 50, obtained: "", remarks: "" },
  { id: "MK-9", assessmentId: "ASM-2", regNo: "24CSE015", name: "Divya Bharathi", section: "CSE-A", maxMarks: 50, obtained: "", remarks: "" },
  { id: "MK-10", assessmentId: "ASM-2", regNo: "24CSE022", name: "Eshwar Prasad", section: "CSE-A", maxMarks: 50, obtained: 47, remarks: "" },
];

export const initialMentoringRecords = [
  { id: "MEN-1", studentRegNo: "24CSE009", studentName: "Charan Reddy", date: "2026-11-28", category: "Attendance", notes: "Discussed low attendance (68%). Advised regular morning attendance and parent call.", followUpAction: "Weekly attendance check", followUpDate: "2026-12-08", status: "Follow-up Needed" },
  { id: "MEN-2", studentRegNo: "24CSE015", studentName: "Divya Bharathi", date: "2026-11-24", category: "Academic", notes: "Borderline attendance (74%). Reviewed CIA-2 preparation plan.", followUpAction: "Verify CIA-2 mock test", followUpDate: "2026-12-09", status: "In Progress" },
  { id: "MEN-3", studentRegNo: "24CSE001", studentName: "Aarav Krishnan", date: "2026-11-19", category: "Career & Research", notes: "Guided on IEEE paper submission for Distributed Consensus.", followUpAction: "Review abstract draft", followUpDate: "2026-12-15", status: "Completed" },
];

export const initialStudentConcerns = [
  { id: "CON-1", studentRegNo: "24CSE009", studentName: "Charan Reddy", type: "Attendance Concern", priority: "High", status: "Open", date: "2026-11-29", description: "Attendance dropped below 70% in CS601 and CS608L; hall ticket risk." },
  { id: "CON-2", studentRegNo: "24CSE081", studentName: "Harini Devi", type: "Academic Performance Concern", priority: "High", status: "Referred to HOD", date: "2026-11-26", description: "Missed 2 lab sessions and scored below pass threshold in CIA-1." },
  { id: "CON-3", studentRegNo: "24CSE065", studentName: "Farhan Ahmed", type: "Assignment Concern", priority: "Medium", status: "In Review", date: "2026-11-30", description: "Late submission on RPC Fault Tolerance Case Study." },
];

export const initialDepartmentNotices = [
  { id: "NOT-1", title: "CIA-2 Question Paper Blueprint Submission", from: "HOD · CSE", date: "2026-12-04", category: "Examination", priority: "Urgent", content: "All faculty handling Sem 4 & Sem 6 subjects must submit CIA-2 question papers to the Exam Cell by Dec 7." },
  { id: "NOT-2", title: "NBA Accreditation Course File Audit", from: "HOD · CSE", date: "2026-12-02", category: "Department", priority: "Important", content: "Keep lesson plans, CO-PO mapping, and sample answer scripts updated for the upcoming audit." },
  { id: "NOT-3", title: "Department Faculty Meeting — Dec 7", from: "HOD · CSE", date: "2026-12-01", category: "Academic", priority: "General", content: "Agenda: Syllabus completion status, slow-learner remedial plan, and lab equipment requests." },
];

export const initialNotifications = [
  { id: "NTF-1", title: "Attendance Pending for CS402 (CSE-A)", category: "Attendance", time: "10 mins ago", unread: true, message: "Period 2 attendance for II Year CSE-A has not been submitted yet.", link: "/faculty/attendance/mark" },
  { id: "NTF-2", title: "22 Assignment Submissions Awaiting Evaluation", category: "Assignment", time: "1 hour ago", unread: true, message: "CS601 Assignment 1 & CS402 Lab Sheet have ungraded submissions.", link: "/faculty/assessments/evaluation" },
  { id: "NTF-3", title: "HOD Approved Attendance Correction (24CSE065)", category: "Approval", time: "Yesterday", unread: false, message: "HOD verified OD certificate for Farhan Ahmed and approved correction.", link: "/faculty/requests/correction" },
  { id: "NTF-4", title: "CIA-2 Internal Examination Schedule Published", category: "Examination", time: "2 days ago", unread: false, message: "CIA-2 starts Dec 10, 2026. Prepare marks entry sheet.", link: "/faculty/assessments/internal" },
];

export const initialMessages = [
  { id: "MSG-1", sender: "Dr. K. S. Ramanathan (HOD)", role: "HOD · CSE", time: "Today, 09:15 AM", subject: "CIA-2 Readiness & Syllabus Status", body: "Please ensure Unit 4 consensus topics are covered before Dec 9 and submit the updated course plan.", unread: true },
  { id: "MSG-2", sender: "Exam Cell Coordinator", role: "Examination Office", time: "Yesterday, 04:30 PM", subject: "CIA-1 Marks Verification Complete", body: "Approved CIA-1 marks for CS601 (CSE-A) have been locked in the central ledger.", unread: false },
];

export const initialLeaveRequests = [
  { id: "LV-1", type: "Casual Leave", fromDate: "2026-12-18", toDate: "2026-12-19", days: 2, reason: "Family function out of station; alternate arrangement made with Prof. R. Vignesh.", status: "Pending HOD Approval", appliedDate: "2026-12-03" },
  { id: "LV-2", type: "Medical Leave", fromDate: "2026-10-10", toDate: "2026-10-10", days: 1, reason: "Viral fever; medical certificate attached.", status: "Approved", appliedDate: "2026-10-09" },
];

export const initialOnDutyRequests = [
  { id: "OD-1", eventName: "IEEE International Conference on Cloud Computing", venue: "IIT Madras", date: "2026-12-14", duration: "1 Day", purpose: "Presenting research paper on Byzantine Fault Tolerance.", status: "Pending HOD Approval", appliedDate: "2026-12-01" },
  { id: "OD-2", eventName: "BoS Curriculum Review Workshop", venue: "Anna University", date: "2026-11-05", duration: "1 Day", purpose: "External Board of Studies member review.", status: "Approved", appliedDate: "2026-11-01" },
];

export const initialResourceRequests = [
  { id: "RES-1", resourceType: "Laboratory", resourceName: "Cloud Lab 2 (30 Systems)", date: "2026-12-09", slot: "02:00 PM - 04:00 PM", purpose: "Extra Kubernetes deployment practice before practical exam.", status: "Pending", requestedDate: "2026-12-04" },
  { id: "RES-2", resourceType: "Projector", resourceName: "Portable HD Projector - LH-301", date: "2026-11-28", slot: "09:00 AM - 10:40 AM", purpose: "Guest lecture on Distributed Ledgers.", status: "Approved", requestedDate: "2026-11-25" },
];

export const initialCoursePlans = [
  { id: "CP-1", subjectCode: "CS601", subjectName: "Distributed Systems", section: "CSE-A & B", totalHours: 45, completedHours: 32, coverage: 72, status: "Submitted to HOD", lastUpdated: "2026-12-01", remarks: "On track for CIA-2 syllabus." },
  { id: "CP-2", subjectCode: "CS402", subjectName: "Design & Analysis of Algorithms", section: "CSE-A", totalHours: 45, completedHours: 29, coverage: 64, status: "Draft", lastUpdated: "2026-11-29", remarks: "Unit 3 Dynamic Programming in progress." },
  { id: "CP-3", subjectCode: "CS608L", subjectName: "Cloud & Distributed Lab", section: "CSE-A", totalHours: 24, completedHours: 19, coverage: 80, status: "Approved by HOD", lastUpdated: "2026-11-27", remarks: "8 of 10 experiments completed." },
];
