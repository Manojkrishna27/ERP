import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import HodSidebar from '../hod/HodSidebar';
import HodTopbar from '../hod/HodTopbar';
import './HodLayout.css';

const titleMap = {
  '/hod/dashboard': { title: 'Department Overview & Operations', subtitle: 'Live status of faculty, today’s classes, and department alerts' },
  '/hod/academics': { title: 'Department Academics & Curriculum', subtitle: 'Courses, syllabus coverage, timetable conflicts, and exam review' },
  '/hod/faculty': { title: 'Faculty Management & Allocation', subtitle: 'Faculty workload, teaching schedules, leaves, and duties' },
  '/hod/students': { title: 'Student Oversight & Academic Welfare', subtitle: 'Attendance shortage monitoring, mentoring, and student concerns' },
  '/hod/approvals': { title: 'Approvals & Request Queue', subtitle: 'Course plans, internal marks, duty leaves, and resource allocations' },
  '/hod/reports': { title: 'Department Reports & Analytics', subtitle: 'Consolidated attendance, syllabus audit, performance, and risk metrics' },
  '/hod/communication': { title: 'Department Communication & Governance', subtitle: 'Notices, minutes of meeting, administrative memos, and circulars' }
};

export default function HodLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const currentInfo = titleMap[location.pathname] || {
    title: 'HOD Executive Portal',
    subtitle: 'Department of Computer Science & Engineering'
  };

  const toggleSidebar = () => setSidebarOpen(prev => !prev);

  return (
    <div className="hod-root">
      <HodSidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />
      <div className="hod-main-wrapper">
        <HodTopbar
          toggleSidebar={toggleSidebar}
          title={currentInfo.title}
          subtitle={currentInfo.subtitle}
        />
        <main className="hod-content-body">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
