import React from 'react';
import { Link } from 'react-router-dom';
import {
  CalendarDays,
  Users,
  BookOpen,
  ClipboardCheck,
  Clock,
  Bell,
  ArrowRight,
  MapPin,
  GraduationCap,
  Check,
  X,
  CheckCircle2,
} from 'lucide-react';
import { useHod } from '../../data/HodContext';

export default function HodDashboard() {
  const {
    departmentInfo,
    todayClasses,
    facultyAvailability,
    alerts,
    deadlines,
    approvals,
    handleApproveRequest,
    handleReturnRequest,
  } = useHod();

  const pending = approvals.filter(a => a.status === 'Pending');

  const today = new Date().toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const stats = [
    {
      title: 'Total Students',
      value: departmentInfo.stats.totalStudents,
      subtitle: '6 Sections · 4 Batches',
      icon: GraduationCap,
      color: 'blue',
    },
    {
      title: 'Faculty Members',
      value: departmentInfo.stats.totalFaculty,
      subtitle: '26 Present · 2 On Leave',
      icon: Users,
      color: 'purple',
    },
    {
      title: 'Active Courses',
      value: departmentInfo.stats.totalCourses,
      subtitle: `${departmentInfo.stats.syllabusCompletion}% Avg Coverage`,
      icon: BookOpen,
      color: 'orange',
    },
    {
      title: 'Pending Sign-offs',
      value: String(pending.length).padStart(2, '0'),
      subtitle: 'Needs HOD Action',
      icon: ClipboardCheck,
      color: 'green',
    },
  ];

  const statusTagStyle = (status) => {
    if (status === 'In Progress' || status === 'Available') {
      return { background: '#e7f6ed', color: '#29935c' };
    }
    if (status === 'Substituted' || status === 'In Lab') {
      return { background: '#fff3d4', color: '#b78617' };
    }
    if (status === 'On Leave') {
      return { background: '#fff0f0', color: '#c14c4c' };
    }
    return { background: '#eaf0fb', color: '#5275b2' };
  };

  const alertTagStyle = (type) => {
    if (type === 'danger') return { background: '#fff0f0', color: '#c14c4c' };
    if (type === 'warning') return { background: '#fff3d4', color: '#b78617' };
    return { background: '#e8f7ef', color: '#328b62' };
  };

  return (
    <div className="hod-dashboard-page">
      {/* Welcome Header (Matched to Student Dashboard) */}
      <section className="hod-welcome">
        <div>
          <span className="hod-welcome-label">HOD PORTAL</span>
          <h1>Welcome back, Dr. Ramanathan!</h1>
          <p>Here&apos;s what&apos;s happening in {departmentInfo.name} today.</p>
        </div>

        <div className="hod-welcome-date">
          <CalendarDays size={18} />
          <span>{today}</span>
        </div>
      </section>

      {/* Navy HOD Info Banner (Matched to Student Info Card) */}
      <section className="hod-info-banner">
        <div className="hod-info-icon">
          <GraduationCap size={30} />
        </div>
        <div className="hod-info-details">
          <h3>Dr. K. S. Ramanathan</h3>
          <p>Head of Department · {departmentInfo.code}</p>
        </div>
        <div className="hod-info-divider" />
        <div className="hod-info-item">
          <span>Department</span>
          <strong>{departmentInfo.name}</strong>
        </div>
        <div className="hod-info-item">
          <span>Current Semester</span>
          <strong>{departmentInfo.currentSemester}</strong>
        </div>
        <div className="hod-info-item">
          <span>Academic Year</span>
          <strong>{departmentInfo.academicYear}</strong>
        </div>
      </section>

      {/* 4-Column Statistics Grid */}
      <section className="hod-stats-grid">
        {stats.map((item) => {
          const Icon = item.icon;
          return (
            <div className="hod-kpi-card" key={item.title}>
              <div className={`hod-kpi-icon ${item.color}`}>
                <Icon size={22} />
              </div>
              <div>
                <p>{item.title}</p>
                <h2>{item.value}</h2>
                <span>{item.subtitle}</span>
              </div>
            </div>
          );
        })}
      </section>

      {/* Main 2-Column Dashboard Grid */}
      <section className="hod-dashboard-grid">
        {/* Left Column */}
        <div className="d-flex flex-column gap-4">
          {/* Today's Class Schedule */}
          <div className="hod-card mb-0">
            <div className="hod-card-body">
              <div className="d-flex justify-content-between align-items-start mb-3">
                <div>
                  <h3 style={{ color: '#172b4d', fontSize: '16px', fontWeight: 700, marginBottom: '6px' }}>
                    Today&apos;s Class Schedule
                  </h3>
                  <p style={{ color: '#8793a7', fontSize: '11px', margin: 0 }}>
                    Live department classes and attendance status
                  </p>
                </div>
                <CalendarDays size={21} style={{ color: '#bd941d' }} />
              </div>

              <div className="d-flex flex-column">
                {todayClasses.map((item, idx) => (
                  <div
                    key={item.id}
                    className="d-flex flex-wrap align-items-center justify-content-between gap-2 py-3"
                    style={{ borderBottom: idx < todayClasses.length - 1 ? '1px solid #edf0f5' : 'none' }}
                  >
                    <div className="d-flex align-items-center gap-2" style={{ minWidth: 140, color: '#8491a5', fontSize: '11px' }}>
                      <Clock size={14} />
                      <span>{item.time}</span>
                    </div>

                    <div style={{ flex: 1, minWidth: 180 }}>
                      <div style={{ color: '#263956', fontSize: '13px', fontWeight: 600, marginBottom: 3 }}>
                        {item.course}
                      </div>
                      <div style={{ color: '#929eb0', fontSize: '11px' }}>
                        {item.section} • {item.room} • {item.faculty}
                      </div>
                    </div>

                    <div className="d-flex align-items-center gap-2">
                      <span
                        style={{
                          ...statusTagStyle(item.status),
                          padding: '5px 9px',
                          borderRadius: '5px',
                          fontSize: '10px',
                          fontWeight: 700,
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {item.status}
                      </span>
                      <span
                        style={{
                          fontSize: '10px',
                          fontWeight: 700,
                          color: item.attendanceMarked ? '#29935c' : '#b78617',
                        }}
                      >
                        {item.attendanceMarked ? 'Logged' : 'Pending'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <Link
                to="/hod/academics"
                className="text-decoration-none d-inline-flex align-items-center gap-2 mt-3"
                style={{ color: '#a47d15', fontSize: '12px', fontWeight: 700 }}
              >
                View Full Academics <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          {/* Critical Alerts */}
          <div className="hod-card mb-0">
            <div className="hod-card-body">
              <div className="d-flex justify-content-between align-items-start mb-3">
                <div>
                  <h3 style={{ color: '#172b4d', fontSize: '16px', fontWeight: 700, marginBottom: '6px' }}>
                    Department Alerts
                  </h3>
                  <p style={{ color: '#8793a7', fontSize: '11px', margin: 0 }}>
                    Attendance, assessment, and compliance notifications
                  </p>
                </div>
                <Bell size={21} style={{ color: '#bd941d' }} />
              </div>

              <div className="d-flex flex-column">
                {alerts.map((a, idx) => (
                  <div
                    key={a.id}
                    className="d-flex gap-3 py-3"
                    style={{ borderBottom: idx < alerts.length - 1 ? '1px solid #edf0f5' : 'none' }}
                  >
                    <div
                      style={{
                        width: 9,
                        height: 9,
                        flexShrink: 0,
                        marginTop: 6,
                        background: '#d5ad37',
                        borderRadius: '50%',
                      }}
                    />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div className="d-flex align-items-center justify-content-between gap-2 mb-1">
                        <h4 style={{ color: '#263956', fontSize: '13px', fontWeight: 600, margin: 0 }}>
                          {a.title}
                        </h4>
                        <span
                          style={{
                            ...alertTagStyle(a.type),
                            padding: '4px 8px',
                            borderRadius: '4px',
                            fontSize: '10px',
                            fontWeight: 700,
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {a.category}
                        </span>
                      </div>
                      <p style={{ margin: '5px 0', color: '#8491a5', fontSize: '11.5px', lineHeight: 1.5 }}>
                        {a.desc}
                      </p>
                      <span style={{ color: '#a1abba', fontSize: '10px' }}>{a.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="d-flex flex-column gap-4">
          {/* Quick Sign-off Queue */}
          <div className="hod-card mb-0">
            <div className="hod-card-body">
              <div className="d-flex justify-content-between align-items-start mb-3">
                <div>
                  <h3 style={{ color: '#172b4d', fontSize: '16px', fontWeight: 700, marginBottom: '6px' }}>
                    Pending Sign-offs ({pending.length})
                  </h3>
                  <p style={{ color: '#8793a7', fontSize: '11px', margin: 0 }}>
                    Quick approval queue for HOD action
                  </p>
                </div>
                <ClipboardCheck size={21} style={{ color: '#bd941d' }} />
              </div>

              {pending.length === 0 ? (
                <div className="hod-empty py-4">
                  <CheckCircle2 size={36} style={{ color: '#319866', marginBottom: 8 }} />
                  <p className="hod-empty-text">All items processed!</p>
                </div>
              ) : (
                <div className="d-flex flex-column gap-3">
                  {pending.slice(0, 3).map((item) => (
                    <div
                      key={item.id}
                      style={{
                        padding: '14px',
                        borderRadius: '10px',
                        border: '1px solid #e9edf4',
                        background: '#f9fafc',
                      }}
                    >
                      <div className="d-flex justify-content-between align-items-center mb-2">
                        <span className="hod-badge hod-badge-gold">{item.type}</span>
                        <span style={{ fontSize: '10px', color: '#8793a8' }}>{item.submittedDate}</span>
                      </div>
                      <div style={{ fontSize: '13px', fontWeight: 700, color: '#172b4d', marginBottom: 3 }}>
                        {item.title}
                      </div>
                      <div style={{ fontSize: '11px', color: '#8290a6', marginBottom: 10 }}>
                        by {item.applicant}
                      </div>
                      <div className="d-flex gap-2">
                        <button
                          type="button"
                          className="hod-btn hod-btn-success hod-btn-sm flex-fill"
                          onClick={() => handleApproveRequest(item.id, 'Quick approved from Dashboard')}
                        >
                          <Check size={14} /> Approve
                        </button>
                        <button
                          type="button"
                          className="hod-btn hod-btn-outline hod-btn-sm"
                          style={{ color: '#c14c4c', borderColor: '#f3d1d1' }}
                          onClick={() => handleReturnRequest(item.id, 'Please revise and resubmit')}
                        >
                          <X size={14} /> Return
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <Link
                to="/hod/approvals"
                className="text-decoration-none d-inline-flex align-items-center gap-2 mt-3"
                style={{ color: '#a47d15', fontSize: '12px', fontWeight: 700 }}
              >
                View All Approvals <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          {/* Faculty Live Presence */}
          <div className="hod-card mb-0">
            <div className="hod-card-body">
              <div className="d-flex justify-content-between align-items-start mb-3">
                <div>
                  <h3 style={{ color: '#172b4d', fontSize: '16px', fontWeight: 700, marginBottom: '6px' }}>
                    Faculty Availability
                  </h3>
                  <p style={{ color: '#8793a7', fontSize: '11px', margin: 0 }}>
                    Current teaching &amp; office status
                  </p>
                </div>
                <Users size={21} style={{ color: '#bd941d' }} />
              </div>

              <div className="d-flex flex-column">
                {facultyAvailability.map((f, idx) => (
                  <div
                    key={f.id}
                    className="d-flex align-items-center justify-content-between gap-2 py-2"
                    style={{ borderBottom: idx < facultyAvailability.length - 1 ? '1px solid #edf0f5' : 'none' }}
                  >
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: '12.5px', fontWeight: 600, color: '#263956' }} className="text-truncate">
                        {f.name}
                      </div>
                      <div style={{ fontSize: '10.5px', color: '#8995a8' }}>{f.currentRoom}</div>
                    </div>
                    <span
                      style={{
                        ...statusTagStyle(f.status),
                        padding: '4px 8px',
                        borderRadius: '5px',
                        fontSize: '10px',
                        fontWeight: 700,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {f.status}
                    </span>
                  </div>
                ))}
              </div>

              <Link
                to="/hod/faculty"
                className="text-decoration-none d-inline-flex align-items-center gap-2 mt-3"
                style={{ color: '#a47d15', fontSize: '12px', fontWeight: 700 }}
              >
                Manage Faculty <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          {/* Upcoming Deadlines */}
          <div className="hod-card mb-0">
            <div className="hod-card-body">
              <div className="d-flex justify-content-between align-items-start mb-3">
                <div>
                  <h3 style={{ color: '#172b4d', fontSize: '16px', fontWeight: 700, marginBottom: '6px' }}>
                    Upcoming Deadlines
                  </h3>
                  <p style={{ color: '#8793a7', fontSize: '11px', margin: 0 }}>
                    Important department milestones
                  </p>
                </div>
                <CalendarDays size={21} style={{ color: '#bd941d' }} />
              </div>

              <div className="d-flex flex-column">
                {deadlines.map((dl, idx) => (
                  <div
                    key={dl.id}
                    className="d-flex align-items-center gap-3 py-3"
                    style={{ borderBottom: idx < deadlines.length - 1 ? '1px solid #edf0f5' : 'none' }}
                  >
                    <div
                      style={{
                        width: 39,
                        height: 39,
                        flexShrink: 0,
                        display: 'grid',
                        placeItems: 'center',
                        background: '#fff5d8',
                        color: '#bd941d',
                        borderRadius: '9px',
                      }}
                    >
                      <CalendarDays size={18} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <h4 style={{ color: '#263956', fontSize: '12px', fontWeight: 600, margin: '0 0 4px' }}>
                        {dl.title}
                      </h4>
                      <p style={{ color: '#8995a8', fontSize: '10.5px', margin: 0 }}>{dl.date}</p>
                    </div>
                    <span style={{ color: dl.daysLeft <= 5 ? '#c14c4c' : '#78869b', fontSize: '10.5px', fontWeight: 700, whiteSpace: 'nowrap' }}>
                      {dl.daysLeft}d left
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Note (Matched to Student Dashboard) */}
      <div className="hod-footer-note">
        <MapPin size={15} />
        <span>Sri Venkateswara Engineering College · HOD Management Portal</span>
      </div>
    </div>
  );
}
