import { Link } from 'react-router-dom';
import {
  CalendarDays,
  BookOpen,
  ClipboardCheck,
  Award,
  Users,
  Clock,
  Bell,
  ArrowRight,
  MapPin,
  Activity,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { useFaculty } from '../../data/useFaculty';

export default function FacultyDashboard() {
  const {
    profile,
    academicYear,
    subjects,
    students,
    timetable,
    submissions,
    assessments,
    calendarEvents,
    departmentNotices,
    recentActivities,
    coursePlans,
  } = useFaculty();

  const todayClasses = timetable.filter(t => t.day === 'Monday');
  const completedCount = todayClasses.filter(t => t.status === 'Completed').length;
  const pendingAttendance = todayClasses.filter(t => !t.attendanceMarked).length;
  const pendingEvals = submissions.filter(s => s.status === 'Pending').length;
  const pendingMarks = assessments.filter(a => a.marksStatus === 'Pending Entry' || a.marksStatus === 'Draft').length;
  const draftPlans = coursePlans.filter(c => c.status === 'Draft').length;

  const today = new Date().toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const kpis = [
    {
      title: "TODAY'S CLASSES",
      value: `${todayClasses.length}`,
      subtitle: `${completedCount} Completed · ${todayClasses.length - completedCount} Remaining`,
      icon: Clock,
      color: 'blue',
      to: '/faculty/timetable',
    },
    {
      title: 'ASSIGNED SUBJECTS',
      value: String(subjects.length).padStart(2, '0'),
      subtitle: '4 Active Sections',
      icon: BookOpen,
      color: 'purple',
      to: '/faculty/subjects',
    },
    {
      title: 'PENDING ATTENDANCE',
      value: String(pendingAttendance).padStart(2, '0'),
      subtitle: 'Entries awaiting submission',
      icon: ClipboardCheck,
      color: 'orange',
      to: '/faculty/attendance/mark',
    },
    {
      title: 'PENDING EVALUATIONS',
      value: String(pendingEvals + pendingMarks).padStart(2, '0'),
      subtitle: `${pendingEvals} Assignments · ${pendingMarks} Marks`,
      icon: Award,
      color: 'gold',
      to: '/faculty/assessments/evaluation',
    },
    {
      title: 'TOTAL STUDENTS',
      value: `${students.length}`,
      subtitle: 'Across assigned sections',
      icon: Users,
      color: 'green',
      to: '/faculty/students',
    },
    {
      title: 'UPCOMING DEADLINES',
      value: String(calendarEvents.length).padStart(2, '0'),
      subtitle: 'Exams, assignments & events',
      icon: CalendarDays,
      color: 'red',
      to: '/faculty/calendar',
    },
  ];

  const statusStyle = (status) => {
    if (status === 'Completed') return { background: '#e7f6ed', color: '#29935c' };
    if (status === 'Current') return { background: '#fff3d4', color: '#b78617' };
    return { background: '#eaf0fb', color: '#5275b2' };
  };

  return (
    <div className="fac-page">
      {/* Welcome Header */}
      <section className="fac-welcome">
        <div>
          <span className="fac-eyebrow">FACULTY PORTAL</span>
          <h1>Welcome back, {profile.name}!</h1>
          <p>Overview of your teaching schedule, pending evaluations, and department updates.</p>
        </div>

        <div className="fac-date-pill">
          <CalendarDays size={16} />
          <span>{today}</span>
        </div>
      </section>

      {/* Navy Faculty Profile Header */}
      <section className="fac-info-banner">
        <div className="fac-info-icon">{profile.initials}</div>
        <div className="fac-info-details">
          <h3>{profile.name}</h3>
          <p>{profile.empId} · {profile.designation}</p>
        </div>
        <div className="fac-info-divider" />
        <div className="fac-info-item">
          <span>Department</span>
          <strong>{profile.department}</strong>
        </div>
        <div className="fac-info-item">
          <span>Academic Year</span>
          <strong>{academicYear}</strong>
        </div>
        <div className="fac-info-item">
          <span>Assigned Semester</span>
          <strong>{profile.semester}</strong>
        </div>
      </section>

      {/* 6 KPI Cards */}
      <section className="fac-stats-grid">
        {kpis.map((k) => {
          const Icon = k.icon;
          return (
            <Link to={k.to} className="fac-kpi-card" key={k.title}>
              <div className={`fac-kpi-icon ${k.color}`}>
                <Icon size={21} />
              </div>
              <div>
                <p>{k.title}</p>
                <h2>{k.value}</h2>
                <span>{k.subtitle}</span>
              </div>
            </Link>
          );
        })}
      </section>

      {/* Main Grid (Matched to Student Dashboard 1.3fr / 0.9fr) */}
      <section className="fac-dashboard-grid">
        {/* Left Column: Today's Class Schedule + Department Notices */}
        <div className="d-flex flex-column gap-4">
          <div className="fac-card mb-0">
            <div className="fac-card-header">
              <span className="fac-card-title">
                <Clock size={18} style={{ color: '#bd941d' }} /> Today&apos;s Class Schedule
              </span>
              <Link to="/faculty/timetable" className="text-decoration-none" style={{ fontSize: '12px', fontWeight: 700, color: '#a47d15' }}>
                Full Timetable →
              </Link>
            </div>
            <div className="table-responsive">
              <table className="fac-table">
                <thead>
                  <tr>
                    <th>Period · Time</th>
                    <th>Subject</th>
                    <th>Class / Room</th>
                    <th>Status</th>
                    <th>Attendance</th>
                  </tr>
                </thead>
                <tbody>
                  {todayClasses.map((t) => (
                    <tr key={t.id}>
                      <td>
                        <div style={{ fontWeight: 700, color: '#10264b' }}>Period {t.period}</div>
                        <div style={{ fontSize: '11px', color: '#8290a6' }}>{t.startTime} - {t.endTime}</div>
                      </td>
                      <td>
                        <div style={{ fontWeight: 600 }}>{t.subject}</div>
                        <div style={{ fontSize: '11px', color: '#bd941d', fontWeight: 700 }}>{t.subjectCode}</div>
                      </td>
                      <td>
                        <div>{t.className} ({t.section})</div>
                        <div style={{ fontSize: '11px', color: '#8290a6' }}>{t.room}</div>
                      </td>
                      <td>
                        <span className="fac-badge" style={statusStyle(t.status)}>{t.status}</span>
                      </td>
                      <td>
                        {t.attendanceMarked ? (
                          <span className="fac-badge fac-badge-green"><CheckCircle2 size={12} /> Marked</span>
                        ) : (
                          <Link to="/faculty/attendance/mark" className="fac-badge fac-badge-amber text-decoration-none">
                            <AlertCircle size={12} /> Pending
                          </Link>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="fac-card mb-0">
            <div className="fac-card-header">
              <span className="fac-card-title">
                <Bell size={18} style={{ color: '#bd941d' }} /> Department Notices
              </span>
              <Link to="/faculty/communication/notices" className="text-decoration-none" style={{ fontSize: '12px', fontWeight: 700, color: '#a47d15' }}>
                View All →
              </Link>
            </div>
            <div className="fac-card-body d-flex flex-column gap-3">
              {departmentNotices.map(n => (
                <div key={n.id} className="pb-2 border-bottom" style={{ borderColor: '#edf0f5' }}>
                  <div className="d-flex justify-content-between align-items-center mb-1">
                    <span className={`fac-badge ${n.priority === 'Urgent' ? 'fac-badge-red' : n.priority === 'Important' ? 'fac-badge-amber' : 'fac-badge-gold'}`}>
                      {n.priority}
                    </span>
                    <span style={{ fontSize: '10.5px', color: '#8793a8' }}>{n.date}</span>
                  </div>
                  <div style={{ fontSize: '12.5px', fontWeight: 700, color: '#172b4d' }}>{n.title}</div>
                  <p style={{ fontSize: '11.5px', color: '#53627b', margin: '4px 0 0' }}>{n.content}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Pending Tasks + Upcoming Activities + Recent Activities */}
        <div className="d-flex flex-column gap-4">
          <div className="fac-card mb-0">
            <div className="fac-card-header">
              <span className="fac-card-title">
                <ClipboardCheck size={18} style={{ color: '#bd941d' }} /> Pending Tasks
              </span>
            </div>
            <div className="fac-card-body d-flex flex-column gap-2">
              {[
                { label: `${pendingAttendance} class attendance entries pending`, badge: 'Attendance', to: '/faculty/attendance/mark', tone: 'fac-badge-amber' },
                { label: `${pendingEvals} assignment submissions awaiting evaluation`, badge: 'Evaluation', to: '/faculty/assessments/evaluation', tone: 'fac-badge-gold' },
                { label: `${pendingMarks} internal assessment marks sheets pending`, badge: 'Marks', to: '/faculty/assessments/marks', tone: 'fac-badge-red' },
                { label: 'Unit 4 & Unit 3 lesson progress updates due', badge: 'Lesson Plan', to: '/faculty/subjects', tone: 'fac-badge-navy' },
                { label: `${draftPlans} course plan draft ready for HOD submission`, badge: 'Course Plan', to: '/faculty/requests/course-plans', tone: 'fac-badge-purple' },
              ].map((task, idx) => (
                <Link
                  key={idx}
                  to={task.to}
                  className="d-flex align-items-center justify-content-between gap-2 p-3 rounded-3 text-decoration-none"
                  style={{ background: '#f9fafc', border: '1px solid #e9edf4', color: '#172b4d' }}
                >
                  <div>
                    <span className={`fac-badge ${task.tone} mb-1`}>{task.badge}</span>
                    <div style={{ fontSize: '12.5px', fontWeight: 600 }}>{task.label}</div>
                  </div>
                  <ArrowRight size={15} style={{ color: '#a47d15', flexShrink: 0 }} />
                </Link>
              ))}
            </div>
          </div>

          <div className="fac-card mb-0">
            <div className="fac-card-header">
              <span className="fac-card-title">
                <CalendarDays size={18} style={{ color: '#bd941d' }} /> Upcoming Activities
              </span>
              <Link to="/faculty/calendar" className="text-decoration-none" style={{ fontSize: '12px', fontWeight: 700, color: '#a47d15' }}>
                Calendar →
              </Link>
            </div>
            <div className="fac-card-body d-flex flex-column gap-3">
              {calendarEvents.slice(0, 4).map(ev => (
                <div key={ev.id} className="d-flex align-items-start gap-3 pb-2 border-bottom" style={{ borderColor: '#edf0f5' }}>
                  <div style={{ width: 36, height: 36, borderRadius: 9, background: '#fff5d8', color: '#bd941d', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                    <CalendarDays size={16} />
                  </div>
                  <div className="flex-grow-1 min-w-0">
                    <div style={{ fontSize: '12.5px', fontWeight: 600, color: '#172b4d' }}>{ev.title}</div>
                    <div style={{ fontSize: '11px', color: '#8290a6' }}>{ev.date} · {ev.category}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="fac-card mb-0">
            <div className="fac-card-header">
              <span className="fac-card-title">
                <Activity size={18} style={{ color: '#bd941d' }} /> Recent Activities
              </span>
            </div>
            <div className="fac-card-body d-flex flex-column gap-3">
              {recentActivities.slice(0, 5).map(act => (
                <div key={act.id} className="d-flex align-items-start gap-2 pb-2 border-bottom" style={{ borderColor: '#edf0f5' }}>
                  <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#f5c842', marginTop: 6, flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: '12.5px', fontWeight: 500, color: '#263956' }}>{act.action}</div>
                    <div style={{ fontSize: '11px', color: '#8793a8' }}>{act.time} · {act.category}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="fac-footer-note">
        <MapPin size={14} />
        <span>Sri Venkateswara Engineering College · Faculty Academic Portal (Frontend Simulation)</span>
      </div>
    </div>
  );
}
