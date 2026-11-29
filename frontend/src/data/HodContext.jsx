import React, { createContext, useContext, useState } from 'react';
import {
  initialDepartmentInfo,
  initialTodayClasses,
  initialFacultyAvailability,
  initialAlerts,
  initialDeadlines,
  initialCourses,
  initialTimetableConflicts,
  initialFacultyList,
  initialStudents,
  initialApprovals,
  initialMeetings,
  initialNotices
} from './hodData';

const HodContext = createContext(null);

export const HodProvider = ({ children }) => {
  const [departmentInfo, setDepartmentInfo] = useState(initialDepartmentInfo);
  const [todayClasses, setTodayClasses] = useState(initialTodayClasses);
  const [facultyAvailability, setFacultyAvailability] = useState(initialFacultyAvailability);
  const [alerts, setAlerts] = useState(initialAlerts);
  const [deadlines, setDeadlines] = useState(initialDeadlines);
  const [courses, setCourses] = useState(initialCourses);
  const [timetableConflicts, setTimetableConflicts] = useState(initialTimetableConflicts);
  const [facultyList, setFacultyList] = useState(initialFacultyList);
  const [students, setStudents] = useState(initialStudents);
  const [approvals, setApprovals] = useState(initialApprovals);
  const [meetings, setMeetings] = useState(initialMeetings);
  const [notices, setNotices] = useState(initialNotices);

  // Approval actions
  const handleApproveRequest = (id, remarks = "Approved by HOD") => {
    setApprovals(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, status: "Approved", actionDate: new Date().toISOString().split('T')[0], remarks }
          : item
      )
    );
    setDepartmentInfo(prev => ({
      ...prev,
      stats: {
        ...prev.stats,
        pendingApprovalsCount: Math.max(0, prev.stats.pendingApprovalsCount - 1)
      }
    }));
  };

  const handleReturnRequest = (id, remarks = "Returned for revisions") => {
    setApprovals(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, status: "Returned", actionDate: new Date().toISOString().split('T')[0], remarks }
          : item
      )
    );
    setDepartmentInfo(prev => ({
      ...prev,
      stats: {
        ...prev.stats,
        pendingApprovalsCount: Math.max(0, prev.stats.pendingApprovalsCount - 1)
      }
    }));
  };

  // Course actions
  const addCourse = (newCourse) => {
    setCourses(prev => [...prev, { ...newCourse, id: newCourse.id || `CS${Math.floor(100 + Math.random() * 900)}` }]);
  };

  const updateCourseSyllabus = (courseId, unitNumber, status) => {
    setCourses(prev =>
      prev.map(c => {
        if (c.id === courseId) {
          const updatedUnits = c.syllabusUnits.map(u => u.unit === unitNumber ? { ...u, status } : u);
          const completedCount = updatedUnits.filter(u => u.status === "Completed").length;
          const newCoverage = Math.round((completedCount / updatedUnits.length) * 100);
          return { ...c, syllabusUnits: updatedUnits, coverage: newCoverage };
        }
        return c;
      })
    );
  };

  // Conflict resolution
  const resolveConflict = (id) => {
    setTimetableConflicts(prev =>
      prev.map(conf => conf.id === id ? { ...conf, status: "Resolved" } : conf)
    );
  };

  // Faculty actions
  const updateFacultyWorkload = (empId, newSubjects) => {
    setFacultyList(prev =>
      prev.map(f => f.empId === empId ? { ...f, subjects: newSubjects, workloadHours: newSubjects.length * 4 } : f)
    );
  };

  // Student actions
  const addStudentConcern = (rollNo, concernText, facultyName = "HOD CSE") => {
    setStudents(prev =>
      prev.map(st => {
        if (st.rollNo === rollNo) {
          const newConcern = {
            date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
            by: facultyName,
            text: concernText
          };
          return {
            ...st,
            flaggedConcerns: st.flaggedConcerns + 1,
            concerns: [...(st.concerns || []), newConcern],
            riskLevel: "Critical"
          };
        }
        return st;
      })
    );
  };

  // Notice & Meeting actions
  const addNotice = (notice) => {
    const newNotice = {
      ...notice,
      id: `NOT-${Date.now().toString().slice(-4)}`,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      author: notice.author || "HOD CSE"
    };
    setNotices(prev => [newNotice, ...prev]);
  };

  const scheduleMeeting = (meeting) => {
    const newMeeting = {
      ...meeting,
      id: `MTG-${Date.now().toString().slice(-4)}`,
      status: "Scheduled",
      actionItems: []
    };
    setMeetings(prev => [newMeeting, ...prev]);
  };

  return (
    <HodContext.Provider
      value={{
        departmentInfo,
        todayClasses,
        facultyAvailability,
        alerts,
        deadlines,
        courses,
        timetableConflicts,
        facultyList,
        students,
        approvals,
        meetings,
        notices,
        handleApproveRequest,
        handleReturnRequest,
        addCourse,
        updateCourseSyllabus,
        resolveConflict,
        updateFacultyWorkload,
        addStudentConcern,
        addNotice,
        scheduleMeeting
      }}
    >
      {children}
    </HodContext.Provider>
  );
};

export const useHod = () => {
  const context = useContext(HodContext);
  if (!context) {
    throw new Error("useHod must be used within a HodProvider");
  }
  return context;
};
