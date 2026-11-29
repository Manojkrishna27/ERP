// Mock data and initial state store for the HOD Portal (Department of Computer Science & Engineering)

export const initialDepartmentInfo = {
  name: "Computer Science & Engineering",
  code: "CSE",
  hodName: "Dr. K. S. Ramanathan, Ph.D.",
  hodEmail: "hod.cse@svec.edu.in",
  cabin: "Block B, Room 302",
  phone: "+91 98765 43210",
  academicYear: "2026 - 2027",
  currentSemester: "Even Semester",
  stats: {
    totalStudents: 480,
    totalFaculty: 28,
    totalCourses: 18,
    sections: 6,
    avgAttendance: 87.4,
    syllabusCompletion: 68.5,
    pendingApprovalsCount: 7,
    atRiskStudentsCount: 14
  }
};

export const initialTodayClasses = [
  { id: "TC-101", time: "09:00 - 10:00 AM", course: "CS601: Distributed Systems", section: "CSE-A (Sem 6)", faculty: "Dr. A. Meenakshi", room: "LH-301", status: "In Progress", attendanceMarked: true },
  { id: "TC-102", time: "10:00 - 11:00 AM", course: "CS402: Design & Analysis of Algorithms", section: "CSE-B (Sem 4)", faculty: "Prof. R. Vignesh", room: "LH-304", status: "Upcoming", attendanceMarked: false },
  { id: "TC-103", time: "11:15 - 01:15 PM", course: "CS608: Cloud Computing Lab", section: "CSE-A (Sem 6)", faculty: "Dr. P. Sundaram & Er. K. Priya", room: "Cloud Lab 2", status: "Upcoming", attendanceMarked: false },
  { id: "TC-104", time: "02:00 - 03:00 PM", course: "CS801: Deep Learning & Neural Networks", section: "CSE-Final (Sem 8)", faculty: "Dr. S. Gayathri (On Leave - Sub: Dr. K. Anand)", room: "Audi-2", status: "Substituted", attendanceMarked: false },
  { id: "TC-105", time: "03:00 - 04:00 PM", course: "CS404: Operating Systems Concepts", section: "CSE-A (Sem 4)", faculty: "Prof. D. Karthik", room: "LH-302", status: "Upcoming", attendanceMarked: false }
];

export const initialFacultyAvailability = [
  { id: "FAC-1", name: "Dr. A. Meenakshi", designation: "Associate Professor", status: "In Class", currentRoom: "LH-301", phone: "Ext 321", freeAfter: "10:00 AM" },
  { id: "FAC-2", name: "Prof. R. Vignesh", designation: "Assistant Professor", status: "Available", currentRoom: "Faculty Lounge B-2", phone: "Ext 324", freeAfter: "Now (Free till 10:00 AM)" },
  { id: "FAC-3", name: "Dr. S. Gayathri", designation: "Professor", status: "On Leave", currentRoom: "-", phone: "-", freeAfter: "Tomorrow" },
  { id: "FAC-4", name: "Prof. D. Karthik", designation: "Assistant Professor", status: "In Lab", currentRoom: "Systems Lab 1", phone: "Ext 328", freeAfter: "01:00 PM" },
  { id: "FAC-5", name: "Dr. P. Sundaram", designation: "Professor & Deputy HOD", status: "Available", currentRoom: "Room B-304", phone: "Ext 311", freeAfter: "Now" }
];

export const initialAlerts = [
  { id: "ALT-1", type: "danger", category: "Attendance Shortage", title: "14 Students < 75% in Sem 6 (CS601)", time: "25 mins ago", desc: "Dr. Meenakshi flagged critical shortages before Cycle Test 2." },
  { id: "ALT-2", type: "warning", category: "Assessment", title: "Internal Assessment 1 Marks Pending", time: "2 hours ago", desc: "Prof. Vignesh (CS402) has not submitted marks. Due yesterday." },
  { id: "ALT-3", type: "info", category: "Syllabus", title: "Syllabus Coverage behind schedule", time: "Yesterday", desc: "CS404 is at 45% coverage against 60% expected milestone." }
];

export const initialDeadlines = [
  { id: "DL-1", title: "Cycle Test 2 Question Paper Submission", date: "Dec 04, 2026", daysLeft: 3, priority: "High" },
  { id: "DL-2", title: "NBA Accreditation Document Audit", date: "Dec 08, 2026", daysLeft: 7, priority: "Critical" },
  { id: "DL-3", title: "Board of Studies (BoS) Curriculum Review", date: "Dec 15, 2026", daysLeft: 14, priority: "Medium" },
  { id: "DL-4", title: "Final Year Capstone Project Phase 1 Review", date: "Dec 20, 2026", daysLeft: 19, priority: "High" }
];

export const initialCourses = [
  {
    id: "CS601",
    name: "Distributed Systems",
    sem: "Semester 6",
    sections: ["CSE-A", "CSE-B"],
    type: "Core",
    credits: 4,
    faculty: "Dr. A. Meenakshi",
    coverage: 72,
    targetCoverage: 70,
    status: "On Track",
    planSubmitted: true,
    planApproved: true,
    syllabusUnits: [
      { unit: 1, title: "Foundations & Clock Sync", status: "Completed", lecturesTaken: 9, planned: 9 },
      { unit: 2, title: "Distributed Consensus & Raft", status: "Completed", lecturesTaken: 11, planned: 10 },
      { unit: 3, title: "RPC & Microservices", status: "In Progress", lecturesTaken: 6, planned: 9 },
      { unit: 4, title: "Fault Tolerance & Paxos", status: "Pending", lecturesTaken: 0, planned: 8 },
      { unit: 5, title: "Distributed File Systems", status: "Pending", lecturesTaken: 0, planned: 9 }
    ]
  },
  {
    id: "CS402",
    name: "Design & Analysis of Algorithms",
    sem: "Semester 4",
    sections: ["CSE-A", "CSE-B"],
    type: "Core",
    credits: 4,
    faculty: "Prof. R. Vignesh",
    coverage: 58,
    targetCoverage: 65,
    status: "Behind Schedule",
    planSubmitted: true,
    planApproved: true,
    syllabusUnits: [
      { unit: 1, title: "Asymptotic Notation & Recurrences", status: "Completed", lecturesTaken: 8, planned: 8 },
      { unit: 2, title: "Divide & Conquer, Greedy", status: "Completed", lecturesTaken: 10, planned: 10 },
      { unit: 3, title: "Dynamic Programming", status: "In Progress", lecturesTaken: 5, planned: 10 },
      { unit: 4, title: "Graph Algorithms & Network Flow", status: "Pending", lecturesTaken: 0, planned: 10 },
      { unit: 5, title: "NP-Completeness & Approximation", status: "Pending", lecturesTaken: 0, planned: 7 }
    ]
  },
  {
    id: "CS608",
    name: "Cloud Computing & DevOps",
    sem: "Semester 6",
    sections: ["CSE-A", "CSE-B"],
    type: "Professional Elective",
    credits: 3,
    faculty: "Dr. P. Sundaram",
    coverage: 80,
    targetCoverage: 70,
    status: "Ahead",
    planSubmitted: true,
    planApproved: true,
    syllabusUnits: [
      { unit: 1, title: "Virtualization & Hypervisors", status: "Completed", lecturesTaken: 7, planned: 7 },
      { unit: 2, title: "AWS & GCP Architecture", status: "Completed", lecturesTaken: 9, planned: 8 },
      { unit: 3, title: "Containers & Kubernetes", status: "Completed", lecturesTaken: 8, planned: 8 },
      { unit: 4, title: "CI/CD Pipelines", status: "In Progress", lecturesTaken: 4, planned: 6 },
      { unit: 5, title: "Cloud Security & Monitoring", status: "Pending", lecturesTaken: 0, planned: 6 }
    ]
  },
  {
    id: "CS801",
    name: "Deep Learning & Neural Networks",
    sem: "Semester 8",
    sections: ["CSE-A"],
    type: "Advanced Elective",
    credits: 3,
    faculty: "Dr. S. Gayathri",
    coverage: 65,
    targetCoverage: 65,
    status: "On Track",
    planSubmitted: true,
    planApproved: true,
    syllabusUnits: [
      { unit: 1, title: "Feedforward Nets & Backprop", status: "Completed", lecturesTaken: 8, planned: 8 },
      { unit: 2, title: "CNNs & Vision Models", status: "Completed", lecturesTaken: 9, planned: 9 },
      { unit: 3, title: "RNNs & Transformers", status: "In Progress", lecturesTaken: 4, planned: 9 },
      { unit: 4, title: "Generative Models (GAN/VAEs)", status: "Pending", lecturesTaken: 0, planned: 7 },
      { unit: 5, title: "Deep RL & LLMs", status: "Pending", lecturesTaken: 0, planned: 7 }
    ]
  },
  {
    id: "CS404",
    name: "Operating Systems Concepts",
    sem: "Semester 4",
    sections: ["CSE-A", "CSE-B"],
    type: "Core",
    credits: 4,
    faculty: "Prof. D. Karthik",
    coverage: 45,
    targetCoverage: 60,
    status: "Lagging",
    planSubmitted: true,
    planApproved: false,
    syllabusUnits: [
      { unit: 1, title: "Kernel Structure & Syscalls", status: "Completed", lecturesTaken: 8, planned: 8 },
      { unit: 2, title: "Process Scheduling & Threads", status: "Completed", lecturesTaken: 9, planned: 9 },
      { unit: 3, title: "Concurrency & Deadlocks", status: "In Progress", lecturesTaken: 2, planned: 9 },
      { unit: 4, title: "Virtual Memory Management", status: "Pending", lecturesTaken: 0, planned: 10 },
      { unit: 5, title: "Storage & File Systems", status: "Pending", lecturesTaken: 0, planned: 9 }
    ]
  }
];

export const initialTimetableConflicts = [
  { id: "CONF-1", day: "Wednesday", slot: "11:15 - 12:15 PM", room: "Lab 3 (Systems Lab)", desc: "Double booking: CS404 OS Lab (Prof. Karthik) & CS608 Cloud Lab overlap", severity: "High", status: "Unresolved" },
  { id: "CONF-2", day: "Friday", slot: "02:00 - 03:00 PM", room: "LH-301", desc: "Faculty conflict: Dr. Meenakshi assigned to both CSE-A Seminar and Guest Lecture coordination", severity: "Medium", status: "Resolved" }
];

export const initialFacultyList = [
  {
    id: "FAC-101",
    name: "Dr. A. Meenakshi",
    empId: "SVEC-FAC-0142",
    designation: "Associate Professor",
    email: "meenakshi.cse@svec.edu.in",
    phone: "+91 94441 23456",
    specialization: "Distributed Systems, Big Data",
    workloadHours: 16,
    maxWorkload: 18,
    subjects: ["CS601 (CSE-A)", "CS601 (CSE-B)", "CS609 Project"],
    menteesCount: 22,
    attendanceCompliance: 98,
    marksSubmissionRate: 100,
    status: "Active",
    responsibilities: ["NBA Criterion 4 Lead", "Class Advisor - Sem 6A"]
  },
  {
    id: "FAC-102",
    name: "Prof. R. Vignesh",
    empId: "SVEC-FAC-0210",
    designation: "Assistant Professor",
    email: "vignesh.cse@svec.edu.in",
    phone: "+91 98840 87654",
    specialization: "Algorithms, Graph Theory",
    workloadHours: 18,
    maxWorkload: 18,
    subjects: ["CS402 (CSE-A)", "CS402 (CSE-B)", "Algorithms Lab"],
    menteesCount: 20,
    attendanceCompliance: 91,
    marksSubmissionRate: 85,
    status: "Active",
    responsibilities: ["Department Timetable Committee", "Competitive Coding Club In-charge"]
  },
  {
    id: "FAC-103",
    name: "Dr. S. Gayathri",
    empId: "SVEC-FAC-0089",
    designation: "Professor",
    email: "gayathri.cse@svec.edu.in",
    phone: "+91 97910 11223",
    specialization: "AI/ML, Deep Learning",
    workloadHours: 14,
    maxWorkload: 16,
    subjects: ["CS801 (CSE-Final)", "Deep Learning Lab"],
    menteesCount: 15,
    attendanceCompliance: 96,
    marksSubmissionRate: 98,
    status: "On Leave (Medical - 2 days)",
    responsibilities: ["Research & Grants Committee Head", "Doctoral Committee Member"]
  },
  {
    id: "FAC-104",
    name: "Prof. D. Karthik",
    empId: "SVEC-FAC-0312",
    designation: "Assistant Professor",
    email: "karthik.cse@svec.edu.in",
    phone: "+91 96001 55443",
    specialization: "Operating Systems, Computer Networks",
    workloadHours: 17,
    maxWorkload: 18,
    subjects: ["CS404 (CSE-A)", "CS404 (CSE-B)", "Networks Lab"],
    menteesCount: 24,
    attendanceCompliance: 86,
    marksSubmissionRate: 80,
    status: "Active",
    responsibilities: ["Hardware & Systems Lab Maintenance", "Alumni Relations Coordinator"]
  },
  {
    id: "FAC-105",
    name: "Dr. P. Sundaram",
    empId: "SVEC-FAC-0045",
    designation: "Professor & Deputy HOD",
    email: "sundaram.cse@svec.edu.in",
    phone: "+91 94432 99887",
    specialization: "Cloud Computing, Information Security",
    workloadHours: 12,
    maxWorkload: 14,
    subjects: ["CS608 (CSE-A)", "Cloud Computing Lab"],
    menteesCount: 18,
    attendanceCompliance: 100,
    marksSubmissionRate: 100,
    status: "Active",
    responsibilities: ["Deputy HOD", "Accreditation Core Coordinator", "Industry Collaboration Head"]
  }
];

export const initialStudents = [
  {
    rollNo: "21CS001",
    regNo: "312421104001",
    name: "Aadhavan S.",
    semester: 6,
    section: "CSE-A",
    cgpa: 8.92,
    attendance: 94.5,
    riskLevel: "Low",
    mentor: "Dr. A. Meenakshi",
    flaggedConcerns: 0,
    duesPending: 0,
    history: { pastSems: [8.8, 8.9, 9.1, 8.7, 9.0], standing: "All Clear" }
  },
  {
    rollNo: "21CS042",
    regNo: "312421104042",
    name: "Kavitha R.",
    semester: 6,
    section: "CSE-A",
    cgpa: 6.24,
    attendance: 68.2,
    riskLevel: "Critical",
    mentor: "Dr. A. Meenakshi",
    flaggedConcerns: 2,
    duesPending: 15000,
    history: { pastSems: [7.1, 6.8, 6.4, 6.0, 6.1], standing: "Arrears in 2 subjects" },
    concerns: [
      { date: "Nov 22, 2026", by: "Dr. Meenakshi", text: "Persistent absence in Distributed Systems lectures; parental notice dispatched." },
      { date: "Nov 25, 2026", by: "Prof. Vignesh", text: "Missed Internal Assessment 1 test without prior medical leave slip." }
    ]
  },
  {
    rollNo: "21CS089",
    regNo: "312421104089",
    name: "Mohammed Farhan",
    semester: 6,
    section: "CSE-B",
    cgpa: 7.15,
    attendance: 72.8,
    riskLevel: "Moderate",
    mentor: "Prof. D. Karthik",
    flaggedConcerns: 1,
    duesPending: 0,
    history: { pastSems: [7.8, 7.5, 7.2, 7.0, 7.1], standing: "All Clear" },
    concerns: [
      { date: "Nov 18, 2026", by: "Prof. D. Karthik", text: "Borderline attendance (72.8%). Requires minimum 75% for exam hall ticket approval." }
    ]
  },
  {
    rollNo: "22CS015",
    regNo: "312422104015",
    name: "Deepika Murugan",
    semester: 4,
    section: "CSE-A",
    cgpa: 9.45,
    attendance: 98.1,
    riskLevel: "Low",
    mentor: "Prof. R. Vignesh",
    flaggedConcerns: 0,
    duesPending: 0,
    history: { pastSems: [9.3, 9.5, 9.5], standing: "Department Rank 1" }
  },
  {
    rollNo: "22CS077",
    regNo: "312422104077",
    name: "Sanjay Kumar B.",
    semester: 4,
    section: "CSE-B",
    cgpa: 5.82,
    attendance: 64.0,
    riskLevel: "Critical",
    mentor: "Prof. R. Vignesh",
    flaggedConcerns: 3,
    duesPending: 32000,
    history: { pastSems: [6.5, 5.9, 5.4], standing: "Probation notice sent" },
    concerns: [
      { date: "Nov 10, 2026", by: "Prof. Vignesh", text: "Severe attendance shortage. Parent-Teacher meeting convened." },
      { date: "Nov 20, 2026", by: "Prof. Karthik", text: "Failed in both Internal Assessment mid-term exams for OS & DAA." }
    ]
  }
];

export const initialApprovals = [
  {
    id: "APP-301",
    type: "Course & Lesson Plan",
    applicant: "Prof. D. Karthik",
    title: "Operating Systems (CS404) Revised Lesson Plan",
    submittedDate: "2026-11-27",
    priority: "High",
    status: "Pending",
    details: "Adjusted schedule adding 6 tutorial periods to cover Virtual Memory and Deadlocks after lagging behind milestone.",
    attachmentName: "CS404_LessonPlan_Rev2.pdf"
  },
  {
    id: "APP-302",
    type: "Internal Marks Submission",
    applicant: "Dr. A. Meenakshi",
    title: "Cycle Test 1 Marks for Distributed Systems (CS601)",
    submittedDate: "2026-11-28",
    priority: "Critical",
    status: "Pending",
    details: "Marks for CSE-A and CSE-B (120 students). Class average: 74.2%. 8 students absent.",
    attachmentName: "CS601_CT1_Scoresheet.xlsx"
  },
  {
    id: "APP-303",
    type: "Faculty On-Duty Request",
    applicant: "Prof. R. Vignesh",
    title: "On-Duty Leave for Smart India Hackathon Mentorship",
    submittedDate: "2026-11-29",
    priority: "Medium",
    status: "Pending",
    details: "Dates: Dec 05 to Dec 07, 2026 at IIT Madras. Substitute assigned: Prof. D. Karthik for CS402.",
    attachmentName: "SIH_Invitation_Vignesh.pdf"
  },
  {
    id: "APP-304",
    type: "Lab Resource Allocation",
    applicant: "Er. K. Priya (Lab Assistant)",
    title: "High Performance Computing Lab Overtime Access for AI Capstone",
    submittedDate: "2026-11-28",
    priority: "Low",
    status: "Pending",
    details: "Request for Lab 4 GPU workstations to remain open till 8:00 PM for Final Year student batches.",
    attachmentName: "Lab_Extension_Requisition.pdf"
  },
  {
    id: "APP-305",
    type: "Student Medical Leave Exemption",
    applicant: "Mohammed Farhan (Roll: 21CS089)",
    title: "Medical Attendance Condonation Request (5 days)",
    submittedDate: "2026-11-26",
    priority: "High",
    status: "Pending",
    details: "Hospital admission certificate attached for dengue fever. Mentored by Prof. Karthik (recommended).",
    attachmentName: "Medical_Hospital_Discharge.pdf"
  },
  {
    id: "APP-299",
    type: "Course & Lesson Plan",
    applicant: "Dr. P. Sundaram",
    title: "Cloud Computing (CS608) Industry Guest Lecture Plan",
    submittedDate: "2026-11-24",
    priority: "Low",
    status: "Approved",
    details: "Lecture by AWS Principal Architect approved on Nov 25.",
    actionDate: "2026-11-25",
    remarks: "Excellent initiative. Forwarded to Dean Academics."
  }
];

export const initialMeetings = [
  {
    id: "MTG-1",
    title: "Monthly Department Faculty Review & CT-2 Preparedness",
    date: "Dec 02, 2026",
    time: "03:30 PM - 04:45 PM",
    venue: "CSE Conference Hall B-301",
    status: "Scheduled",
    agenda: [
      "Review syllabus coverage across all semesters",
      "Analysis of CT-1 results and slow learner identification",
      "NBA Criterion 4 documentation sign-off",
      "Allocation of external lab examiners"
    ],
    actionItems: [
      { task: "Prepare CT-1 Consolidated Marksheet", owner: "Prof. Vignesh", status: "In Progress" },
      { task: "Draft lab external schedule proposal", owner: "Dr. Sundaram", status: "Pending" }
    ]
  },
  {
    id: "MTG-2",
    title: "Class Committee Meeting - Sem 6 CSE-A",
    date: "Nov 26, 2026",
    time: "02:00 PM - 03:00 PM",
    venue: "Seminar Hall 2",
    status: "Completed",
    agenda: ["Student feedback on core courses", "Lab workstation speed issues"],
    actionItems: [
      { task: "Replace faulty RAM in Systems Lab 2", owner: "Lab Admin", status: "Completed" },
      { task: "Schedule 2 extra tutorial classes for CS601", owner: "Dr. Meenakshi", status: "Done" }
    ]
  }
];

export const initialNotices = [
  {
    id: "NOT-1",
    title: "Submission of Question Papers for Cycle Test 2",
    date: "Nov 28, 2026",
    target: "Faculty",
    priority: "Urgent",
    content: "All course coordinators are strictly instructed to submit 2 sets of Cycle Test 2 question papers adhering to Bloom's taxonomy mapping to the HOD office by Dec 04 without delay.",
    author: "HOD CSE"
  },
  {
    id: "NOT-2",
    title: "Special Remedial Coaching for Slow Learners in Algorithms (CS402)",
    date: "Nov 25, 2026",
    target: "Students",
    priority: "Important",
    content: "Remedial classes will commence from Monday 4:30 PM to 5:30 PM in LH-304. Attendance is compulsory for students scoring below 50% in CT-1.",
    author: "HOD CSE & Prof. Vignesh"
  },
  {
    id: "NOT-3",
    title: "Institutional Circular: Winter Vacation & Project Submissions",
    date: "Nov 22, 2026",
    target: "Department",
    priority: "General",
    content: "Circular from Principal Office regarding winter break schedule and final year capstone phase-1 evaluation schedule.",
    author: "Principal's Office"
  }
];
