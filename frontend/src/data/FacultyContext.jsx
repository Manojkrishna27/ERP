import { useState } from 'react';
import { FacultyContext } from './useFaculty';
import {
  initialFacultyProfile,
  initialSubjects,
  initialClasses,
  initialStudents,
  initialTimetable,
  initialCalendarEvents,
  initialMaterials,
  initialAnnouncements,
  initialAssignments,
  initialSubmissions,
  initialAttendanceHistory,
  initialAttendanceCorrections,
  initialAssessments,
  initialMarksEntries,
  initialMentoringRecords,
  initialStudentConcerns,
  initialDepartmentNotices,
  initialNotifications,
  initialMessages,
  initialLeaveRequests,
  initialOnDutyRequests,
  initialResourceRequests,
  initialCoursePlans,
} from './facultyData';

// Context instance imported from ./useFaculty

export const FacultyProvider = ({ children }) => {
  const [profile, setProfile] = useState(initialFacultyProfile);
  const [academicYear, setAcademicYear] = useState(initialFacultyProfile.academicYear);
  const [selectedSemester, setSelectedSemester] = useState('ALL');
  const [globalSearch, setGlobalSearch] = useState('');

  const [subjects, setSubjects] = useState(initialSubjects);
  const [classes] = useState(initialClasses);
  const [students] = useState(initialStudents);
  const [timetable, setTimetable] = useState(initialTimetable);
  const [calendarEvents] = useState(initialCalendarEvents);
  const [materials, setMaterials] = useState(initialMaterials);
  const [announcements, setAnnouncements] = useState(initialAnnouncements);
  const [assignments, setAssignments] = useState(initialAssignments);
  const [submissions, setSubmissions] = useState(initialSubmissions);
  const [attendanceHistory, setAttendanceHistory] = useState(initialAttendanceHistory);
  const [attendanceCorrections, setAttendanceCorrections] = useState(initialAttendanceCorrections);
  const [assessments, setAssessments] = useState(initialAssessments);
  const [marksEntries, setMarksEntries] = useState(initialMarksEntries);
  const [mentoringRecords, setMentoringRecords] = useState(initialMentoringRecords);
  const [studentConcerns, setStudentConcerns] = useState(initialStudentConcerns);
  const [departmentNotices] = useState(initialDepartmentNotices);
  const [notifications, setNotifications] = useState(initialNotifications);
  const [messages, setMessages] = useState(initialMessages);
  const [leaveRequests, setLeaveRequests] = useState(initialLeaveRequests);
  const [onDutyRequests, setOnDutyRequests] = useState(initialOnDutyRequests);
  const [resourceRequests, setResourceRequests] = useState(initialResourceRequests);
  const [coursePlans, setCoursePlans] = useState(initialCoursePlans);

  const [recentActivities, setRecentActivities] = useState([
    { id: 'ACT-1', action: 'Submitted attendance for CS601 (CSE-A)', time: 'Today, 09:55 AM', category: 'Attendance' },
    { id: 'ACT-2', action: 'Uploaded Raft_Consensus_Deck.pptx to CS601', time: 'Nov 26, 04:10 PM', category: 'Material' },
    { id: 'ACT-3', action: 'Evaluated 12 submissions for Vector Clocks Assignment', time: 'Nov 24, 02:20 PM', category: 'Evaluation' },
    { id: 'ACT-4', action: 'Published CIA-2 Portion announcement', time: 'Dec 04, 11:00 AM', category: 'Announcement' },
  ]);

  const [toast, setToast] = useState(null);

  const notifyToast = (message, type = 'success') => {
    setToast({ id: Date.now(), message, type });
    setTimeout(() => {
      setToast(prev => (prev && Date.now() - prev.id >= 3200 ? null : prev));
    }, 3500);
  };

  const logActivity = (action, category) => {
    setRecentActivities(prev => [
      { id: `ACT-${Date.now()}`, action, time: 'Just now', category },
      ...prev.slice(0, 7),
    ]);
  };

  // Materials CRUD (simulated)
  const addMaterial = (mat) => {
    setMaterials(prev => [
      {
        ...mat,
        id: `MAT-${Date.now()}`,
        uploadDate: new Date().toISOString().split('T')[0],
      },
      ...prev,
    ]);
    logActivity(`Uploaded study material "${mat.title}" (${mat.subjectCode})`, 'Material');
    notifyToast(`Material "${mat.title}" added (simulated frontend state).`);
  };

  const updateMaterial = (id, updated) => {
    setMaterials(prev => prev.map(m => (m.id === id ? { ...m, ...updated } : m)));
    notifyToast('Study material updated.');
  };

  const deleteMaterial = (id) => {
    setMaterials(prev => prev.filter(m => m.id !== id));
    notifyToast('Study material removed from list.', 'info');
  };

  // Announcements CRUD
  const addAnnouncement = (ann) => {
    setAnnouncements(prev => [{ ...ann, id: `ANN-${Date.now()}` }, ...prev]);
    logActivity(`Created announcement "${ann.title}"`, 'Announcement');
    notifyToast(`Announcement "${ann.title}" saved (${ann.status}).`);
  };

  const updateAnnouncement = (id, updated) => {
    setAnnouncements(prev => prev.map(a => (a.id === id ? { ...a, ...updated } : a)));
    notifyToast('Announcement updated.');
  };

  const deleteAnnouncement = (id) => {
    setAnnouncements(prev => prev.filter(a => a.id !== id));
    notifyToast('Announcement deleted.', 'info');
  };

  // Assignments CRUD
  const addAssignment = (asg) => {
    setAssignments(prev => [
      {
        ...asg,
        id: `ASG-${Date.now()}`,
        totalStudents: 62,
        submittedCount: 0,
        evaluatedCount: 0,
      },
      ...prev,
    ]);
    logActivity(`Created assignment "${asg.title}" for ${asg.subjectCode}`, 'Assignment');
    notifyToast(`Assignment "${asg.title}" created.`);
  };

  const updateAssignment = (id, updated) => {
    setAssignments(prev => prev.map(a => (a.id === id ? { ...a, ...updated } : a)));
    notifyToast('Assignment updated.');
  };

  // Evaluate submission
  const evaluateSubmission = (subId, marks, feedback) => {
    setSubmissions(prev =>
      prev.map(s =>
        s.id === subId
          ? { ...s, marks: Number(marks), feedback, status: 'Evaluated' }
          : s
      )
    );
    logActivity('Evaluated student assignment submission', 'Evaluation');
    notifyToast('Submission evaluated and marks recorded.');
  };

  // Lesson progress update
  const updateLessonUnit = (subjectId, unitNo, status, completedHours) => {
    setSubjects(prev =>
      prev.map(subj => {
        if (subj.id !== subjectId) return subj;
        const updatedUnits = subj.syllabusUnits.map(u =>
          u.unit === unitNo
            ? {
                ...u,
                status,
                completed: completedHours !== undefined ? Number(completedHours) : u.completed,
                lastDate: new Date().toISOString().split('T')[0],
              }
            : u
        );
        const totalHrs = updatedUnits.reduce((acc, u) => acc + u.hours, 0);
        const compHrs = updatedUnits.reduce((acc, u) => acc + u.completed, 0);
        return {
          ...subj,
          syllabusUnits: updatedUnits,
          coverage: totalHrs ? Math.round((compHrs / totalHrs) * 100) : subj.coverage,
        };
      })
    );
    logActivity(`Updated Unit ${unitNo} lesson progress for ${subjectId}`, 'Syllabus');
    notifyToast(`Unit ${unitNo} progress updated for ${subjectId}.`);
  };

  // Submit attendance (simulated)
  const submitAttendance = ({ date, subjectCode, className, section, total, present, absent }) => {
    const duplicate = attendanceHistory.some(
      a => a.date === date && a.subjectCode === subjectCode && a.section === section
    );
    if (duplicate) {
      notifyToast(`Attendance already submitted for ${subjectCode} (${section}) on ${date}.`, 'warning');
      return false;
    }
    setAttendanceHistory(prev => [
      {
        id: `ATT-${Date.now()}`,
        date,
        subjectCode,
        className,
        section,
        total,
        present,
        absent,
        status: 'Submitted',
      },
      ...prev,
    ]);
    setTimetable(prev =>
      prev.map(t =>
        t.subjectCode === subjectCode && t.section === section
          ? { ...t, attendanceMarked: true }
          : t
      )
    );
    logActivity(`Submitted attendance for ${subjectCode} (${section}) — ${present}/${total} present`, 'Attendance');
    notifyToast(`Attendance submitted for ${subjectCode} (${section}).`);
    return true;
  };

  // Attendance correction request
  const submitAttendanceCorrection = (req) => {
    setAttendanceCorrections(prev => [
      {
        ...req,
        id: `COR-${Date.now()}`,
        status: 'Pending HOD Approval',
        submittedDate: new Date().toISOString().split('T')[0],
      },
      ...prev,
    ]);
    logActivity(`Submitted attendance correction for ${req.studentRegNo}`, 'Request');
    notifyToast('Attendance correction request submitted to HOD.');
  };

  // Assessments & Marks
  const addAssessment = (asm) => {
    setAssessments(prev => [
      { ...asm, id: `ASM-${Date.now()}`, marksStatus: 'Pending Entry', avgMarks: 0 },
      ...prev,
    ]);
    logActivity(`Created assessment "${asm.title}"`, 'Assessment');
    notifyToast(`Assessment "${asm.title}" created.`);
  };

  const saveMarks = (assessmentId, updatedRows, submitToHod = false) => {
    setMarksEntries(prev => {
      const others = prev.filter(m => m.assessmentId !== assessmentId);
      return [...others, ...updatedRows];
    });
    const numeric = updatedRows.map(r => Number(r.obtained)).filter(n => !Number.isNaN(n) && n >= 0);
    const avg = numeric.length ? Number((numeric.reduce((a, b) => a + b, 0) / numeric.length).toFixed(1)) : 0;
    setAssessments(prev =>
      prev.map(a =>
        a.id === assessmentId
          ? { ...a, marksStatus: submitToHod ? 'Submitted to HOD' : 'Draft', avgMarks: avg }
          : a
      )
    );
    logActivity(
      submitToHod ? `Submitted marks for ${assessmentId} to HOD` : `Saved marks draft for ${assessmentId}`,
      'Marks'
    );
    notifyToast(submitToHod ? 'Marks submitted for HOD review.' : 'Marks saved as draft.');
  };

  // Mentoring & Concerns
  const addMentoringRecord = (rec) => {
    setMentoringRecords(prev => [{ ...rec, id: `MEN-${Date.now()}` }, ...prev]);
    logActivity(`Logged mentoring session for ${rec.studentName}`, 'Mentoring');
    notifyToast(`Mentoring record saved for ${rec.studentName}.`);
  };

  const addStudentConcern = (concern) => {
    setStudentConcerns(prev => [
      { ...concern, id: `CON-${Date.now()}`, date: new Date().toISOString().split('T')[0], status: 'Open' },
      ...prev,
    ]);
    logActivity(`Raised concern for ${concern.studentName}`, 'Support');
    notifyToast('Student concern logged.');
  };

  // Notifications & Messages
  const markNotificationRead = (id) => {
    setNotifications(prev => prev.map(n => (n.id === id ? { ...n, unread: false } : n)));
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
    notifyToast('All notifications marked as read.', 'info');
  };

  const sendMessage = (msg) => {
    setMessages(prev => [
      { ...msg, id: `MSG-${Date.now()}`, time: 'Just now', unread: false },
      ...prev,
    ]);
    notifyToast('Message sent (simulated).');
  };

  // Requests & Course Plans
  const addLeaveRequest = (req) => {
    setLeaveRequests(prev => [
      { ...req, id: `LV-${Date.now()}`, status: 'Pending HOD Approval', appliedDate: new Date().toISOString().split('T')[0] },
      ...prev,
    ]);
    logActivity(`Applied for ${req.type} (${req.days} day/s)`, 'Request');
    notifyToast('Leave request submitted for HOD approval.');
  };

  const addOnDutyRequest = (req) => {
    setOnDutyRequests(prev => [
      { ...req, id: `OD-${Date.now()}`, status: 'Pending HOD Approval', appliedDate: new Date().toISOString().split('T')[0] },
      ...prev,
    ]);
    logActivity(`Submitted On-Duty request: ${req.eventName}`, 'Request');
    notifyToast('On-Duty request submitted.');
  };

  const addResourceRequest = (req) => {
    setResourceRequests(prev => [
      { ...req, id: `RES-${Date.now()}`, status: 'Pending', requestedDate: new Date().toISOString().split('T')[0] },
      ...prev,
    ]);
    logActivity(`Requested ${req.resourceType}: ${req.resourceName}`, 'Request');
    notifyToast('Resource request submitted.');
  };

  const submitCoursePlan = (id, remarks) => {
    setCoursePlans(prev =>
      prev.map(cp =>
        cp.id === id
          ? { ...cp, status: 'Submitted to HOD', remarks: remarks || cp.remarks, lastUpdated: new Date().toISOString().split('T')[0] }
          : cp
      )
    );
    notifyToast('Course plan submitted to HOD.');
  };

  // Profile update (authorized editable fields only)
  const updateProfile = (updates) => {
    setProfile(prev => ({ ...prev, ...updates }));
    notifyToast('Profile details updated.');
  };

  return (
    <FacultyContext.Provider
      value={{
        profile,
        updateProfile,
        academicYear,
        setAcademicYear,
        selectedSemester,
        setSelectedSemester,
        globalSearch,
        setGlobalSearch,
        subjects,
        classes,
        students,
        timetable,
        calendarEvents,
        materials,
        addMaterial,
        updateMaterial,
        deleteMaterial,
        announcements,
        addAnnouncement,
        updateAnnouncement,
        deleteAnnouncement,
        assignments,
        addAssignment,
        updateAssignment,
        submissions,
        evaluateSubmission,
        updateLessonUnit,
        attendanceHistory,
        submitAttendance,
        attendanceCorrections,
        submitAttendanceCorrection,
        assessments,
        addAssessment,
        marksEntries,
        saveMarks,
        mentoringRecords,
        addMentoringRecord,
        studentConcerns,
        addStudentConcern,
        departmentNotices,
        notifications,
        markNotificationRead,
        markAllNotificationsRead,
        messages,
        sendMessage,
        leaveRequests,
        addLeaveRequest,
        onDutyRequests,
        addOnDutyRequest,
        resourceRequests,
        addResourceRequest,
        coursePlans,
        submitCoursePlan,
        recentActivities,
        toast,
        notifyToast,
        setToast,
      }}
    >
      {children}
    </FacultyContext.Provider>
  );
};


