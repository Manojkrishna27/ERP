import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaUserGraduate, FaChalkboardTeacher, FaBook, FaHourglassHalf,
  FaClock, FaCheckCircle, FaExclamationTriangle, FaCalendarCheck,
  FaArrowRight, FaBell, FaExclamationCircle, FaInfoCircle,
  FaCheck, FaTimes, FaChevronRight
} from 'react-icons/fa';
import { useHod } from '../../data/HodContext';

/* ── small helper: coloured circle icon wrapper ─────────── */
const IconBox = ({ icon: Icon, color, bg, size = '1.25rem' }) => (
  <div style={{
    width: 48, height: 48, borderRadius: 12,
    background: bg, flexShrink: 0,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: size, color
  }}>
    <Icon />
  </div>
);

/* ── Status pill helper ───────────────────────────────── */
const StatusPill = ({ status }) => {
  const cfg = {
    'In Progress':  { bg: '#DCFCE7', color: '#16A34A', dot: '#16A34A' },
    'Substituted':  { bg: '#FEF3C7', color: '#D97706', dot: '#D97706' },
    'Upcoming':     { bg: '#fff3b8', color: '#594400', dot: '#dcae18' },
    'Available':    { bg: '#DCFCE7', color: '#16A34A', dot: '#16A34A' },
    'In Class':     { bg: '#fff3b8', color: '#594400', dot: '#dcae18' },
    'In Lab':       { bg: '#EDE9FE', color: '#7C3AED', dot: '#7C3AED' },
    'On Leave':     { bg: '#FEE2E2', color: '#DC2626', dot: '#DC2626' },
  };
  const s = cfg[status] || { bg: '#F1F5F9', color: '#64748B', dot: '#94A3B8' };
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 5,
      padding: '3px 10px', borderRadius: 999,
      fontSize: '0.72rem', fontWeight: 600,
      background: s.bg, color: s.color
    }}>
      <span style={{ width: 6, height: 6, borderRadius: '50%', background: s.dot, display: 'inline-block' }} />
      {status}
    </span>
  );
};

export default function HodDashboard() {
  const {
    departmentInfo, todayClasses, facultyAvailability,
    alerts, deadlines, approvals,
    handleApproveRequest, handleReturnRequest
  } = useHod();

  const [actionRemark, setActionRemark] = useState({});
  const pending = approvals.filter(a => a.status === 'Pending');

  const kpi = [
    {
      icon: FaUserGraduate, value: departmentInfo.stats.totalStudents,
      label: 'Total Students', sub: '6 Sections · 4 Batches',
      color: '#594400', bg: '#fff3b8', accent: '#ffc817'
    },
    {
      icon: FaChalkboardTeacher, value: departmentInfo.stats.totalFaculty,
      label: 'Faculty Members', sub: '26 Present · 2 On Leave',
      color: '#0D9488', bg: '#CCFBF1', accent: '#0D9488'
    },
    {
      icon: FaBook, value: departmentInfo.stats.totalCourses,
      label: 'Active Courses', sub: `${departmentInfo.stats.syllabusCompletion}% Avg Coverage`,
      color: '#7C3AED', bg: '#EDE9FE', accent: '#7C3AED'
    },
    {
      icon: FaHourglassHalf, value: pending.length,
      label: 'Pending Sign-offs', sub: 'Needs HOD Action',
      color: '#D97706', bg: '#FEF3C7', accent: '#D97706'
    },
  ];

  const alertIcon = (type) => ({
    danger:  { icon: FaExclamationCircle, color: '#DC2626', border: '#DC2626', bg: '#FEF2F2' },
    warning: { icon: FaExclamationTriangle, color: '#D97706', border: '#D97706', bg: '#FFFBEB' },
    info:    { icon: FaInfoCircle, color: '#594400', border: '#ffc817', bg: '#fff9e8' },
  }[type] || { icon: FaBell, color: '#64748B', border: '#94A3B8', bg: '#F8FAFC' });

  const priorityStyle = {
    Critical: { bg: '#FEE2E2', color: '#DC2626' },
    High:     { bg: '#FEF3C7', color: '#D97706' },
    Medium:   { bg: '#fff3b8', color: '#594400' },
    Low:      { bg: '#F1F5F9', color: '#64748B' },
  };

  return (
    <div>
      {/* ── KPI GRID ──────────────────────────────────────── */}
      <div className="row g-3 mb-4">
        {kpi.map((k, i) => (
          <div key={i} className="col-12 col-sm-6 col-xl-3">
            <div className="hod-stat-card" style={{ borderLeft: `4px solid ${k.accent}` }}>
              <div className="hod-stat-icon" style={{ background: k.bg, color: k.color }}>
                <k.icon />
              </div>
              <div>
                <div className="hod-stat-val">{k.value}</div>
                <div className="hod-stat-lbl">{k.label}</div>
                <div className="hod-stat-sub" style={{ color: k.color }}>{k.sub}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ── TODAY'S SCHEDULE + FACULTY PRESENCE ────────────── */}
      <div className="row g-3 mb-4">

        {/* CLASS SCHEDULE */}
        <div className="col-12 col-lg-8">
          <div className="hod-card mb-0" style={{ height: '100%' }}>
            <div className="hod-card-header">
              <div className="hod-card-title">
                <FaClock style={{ color: '#dcae18' }} />
                Today's Class Schedule
              </div>
              <span style={{
                fontSize: '0.75rem', fontWeight: 700,
                padding: '3px 10px', borderRadius: 999,
                background: '#fff3b8', color: '#594400',
                border: '1px solid #f6d96b'
              }}>
                {todayClasses.length} slots
              </span>
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table className="table mb-0" style={{ fontSize: '0.84rem' }}>
                <thead>
                  <tr style={{ background: '#F8FAFC' }}>
                    <th style={{ padding: '0.65rem 1rem', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.4px', color: '#64748B', fontWeight: 600, whiteSpace: 'nowrap', borderBottom: '1px solid #E2E8F0' }}>Time · Venue</th>
                    <th style={{ padding: '0.65rem 1rem', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.4px', color: '#64748B', fontWeight: 600, borderBottom: '1px solid #E2E8F0' }}>Course & Section</th>
                    <th style={{ padding: '0.65rem 1rem', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.4px', color: '#64748B', fontWeight: 600, whiteSpace: 'nowrap', borderBottom: '1px solid #E2E8F0' }}>Faculty</th>
                    <th style={{ padding: '0.65rem 1rem', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.4px', color: '#64748B', fontWeight: 600, borderBottom: '1px solid #E2E8F0' }}>Status</th>
                    <th style={{ padding: '0.65rem 1rem', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.4px', color: '#64748B', fontWeight: 600, textAlign: 'right', borderBottom: '1px solid #E2E8F0' }}>Attendance</th>
                  </tr>
                </thead>
                <tbody>
                  {todayClasses.map((item, idx) => (
                    <tr key={item.id} style={{ borderBottom: idx < todayClasses.length - 1 ? '1px solid #F1F5F9' : 'none' }}>
                      <td style={{ padding: '0.9rem 1rem' }}>
                        <div style={{ fontWeight: 600, color: '#1E293B', fontSize: '0.82rem' }}>{item.time}</div>
                        <div style={{ fontSize: '0.72rem', marginTop: 2 }}>
                          <span style={{ background: '#F1F5F9', color: '#475569', padding: '1px 7px', borderRadius: 4, fontWeight: 500 }}>
                            {item.room}
                          </span>
                        </div>
                      </td>
                      <td style={{ padding: '0.9rem 1rem' }}>
                        <div style={{ fontWeight: 700, color: '#10234a', fontSize: '0.84rem' }}>{item.course}</div>
                        <div style={{ fontSize: '0.72rem', color: '#64748B', marginTop: 2 }}>{item.section}</div>
                      </td>
                      <td style={{ padding: '0.9rem 1rem', maxWidth: 200 }}>
                        <div style={{ fontSize: '0.82rem', color: '#334155', fontWeight: 500, lineHeight: 1.3 }}>{item.faculty}</div>
                      </td>
                      <td style={{ padding: '0.9rem 1rem' }}>
                        <StatusPill status={item.status} />
                      </td>
                      <td style={{ padding: '0.9rem 1rem', textAlign: 'right' }}>
                        {item.attendanceMarked ? (
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: '#16A34A', fontSize: '0.75rem', fontWeight: 600 }}>
                            <FaCheckCircle /> Logged
                          </span>
                        ) : (
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: '#D97706', fontSize: '0.75rem', fontWeight: 600 }}>
                            <FaClock /> Pending
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* FACULTY LIVE PRESENCE */}
        <div className="col-12 col-lg-4">
          <div className="hod-card mb-0" style={{ height: '100%' }}>
            <div className="hod-card-header">
              <div className="hod-card-title">
                <FaChalkboardTeacher style={{ color: '#0D9488' }} />
                Faculty Live Presence
              </div>
              <Link to="/hod/faculty" style={{ fontSize: '0.75rem', fontWeight: 700, color: '#594400', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 3 }}>
                All <FaChevronRight style={{ fontSize: '0.6rem' }} />
              </Link>
            </div>
            <div style={{ padding: '0.5rem 0' }}>
              {facultyAvailability.map((f, idx) => (
                <div
                  key={f.id}
                  style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: '0.75rem 1.25rem',
                    borderBottom: idx < facultyAvailability.length - 1 ? '1px solid #F1F5F9' : 'none'
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: '0.84rem', fontWeight: 600, color: '#1E293B', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {f.name}
                    </div>
                    <div style={{ fontSize: '0.72rem', color: '#64748B', marginTop: 2 }}>{f.currentRoom}</div>
                  </div>
                  <StatusPill status={f.status} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── ALERTS + DEADLINES + QUICK APPROVALS ────────────── */}
      <div className="row g-3">

        {/* ALERTS */}
        <div className="col-12 col-md-6 col-xl-4">
          <div className="hod-card mb-0">
            <div className="hod-card-header">
              <div className="hod-card-title">
                <FaBell style={{ color: '#DC2626' }} />
                Critical Alerts
              </div>
              <span style={{
                fontSize: '0.72rem', fontWeight: 700,
                padding: '3px 9px', borderRadius: 999,
                background: '#FEE2E2', color: '#DC2626'
              }}>
                {alerts.length} Active
              </span>
            </div>
            <div className="hod-card-body" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {alerts.map(a => {
                const cfg = alertIcon(a.type);
                return (
                  <div
                    key={a.id}
                    style={{
                      padding: '0.9rem 1rem',
                      borderRadius: 10,
                      background: cfg.bg,
                      borderLeft: `3px solid ${cfg.border}`
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 4 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <cfg.icon style={{ color: cfg.color, fontSize: '0.85rem', flexShrink: 0 }} />
                        <span style={{ fontSize: '0.72rem', fontWeight: 700, color: cfg.color, textTransform: 'uppercase', letterSpacing: '0.3px' }}>
                          {a.category}
                        </span>
                      </div>
                      <span style={{ fontSize: '0.68rem', color: '#94A3B8' }}>{a.time}</span>
                    </div>
                    <div style={{ fontSize: '0.82rem', fontWeight: 600, color: '#1E293B', marginBottom: 4 }}>{a.title}</div>
                    <p style={{ fontSize: '0.76rem', color: '#475569', margin: 0 }}>{a.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* DEADLINES */}
        <div className="col-12 col-md-6 col-xl-4">
          <div className="hod-card mb-0">
            <div className="hod-card-header">
              <div className="hod-card-title">
                <FaCalendarCheck style={{ color: '#D97706' }} />
                Upcoming Deadlines
              </div>
            </div>
            <div className="hod-card-body" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {deadlines.map(dl => {
                const ps = priorityStyle[dl.priority] || priorityStyle.Low;
                const urgent = dl.daysLeft <= 5;
                return (
                  <div
                    key={dl.id}
                    style={{
                      padding: '0.9rem 1rem',
                      borderRadius: 10,
                      border: `1px solid ${urgent ? '#FEE2E2' : '#E2E8F0'}`,
                      background: urgent ? '#FFF7F7' : '#FFFFFF'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                      <span style={{ fontSize: '0.7rem', fontWeight: 700, padding: '2px 8px', borderRadius: 999, background: ps.bg, color: ps.color }}>
                        {dl.priority}
                      </span>
                      <span style={{
                        fontSize: '0.72rem', fontWeight: 700,
                        padding: '2px 8px', borderRadius: 999,
                        background: urgent ? '#FEE2E2' : '#F1F5F9',
                        color: urgent ? '#DC2626' : '#475569'
                      }}>
                        {dl.daysLeft}d left
                      </span>
                    </div>
                    <div style={{ fontSize: '0.84rem', fontWeight: 600, color: '#1E293B', lineHeight: 1.3, marginBottom: 4 }}>
                      {dl.title}
                    </div>
                    <div style={{ fontSize: '0.72rem', color: '#64748B' }}>{dl.date}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* QUICK SIGN-OFF QUEUE */}
        <div className="col-12 col-xl-4">
          <div className="hod-card mb-0">
            <div className="hod-card-header">
              <div className="hod-card-title">
                <FaHourglassHalf style={{ color: '#7C3AED' }} />
                Quick Sign-off Queue
              </div>
              <Link to="/hod/approvals" style={{ fontSize: '0.75rem', fontWeight: 700, color: '#594400', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 3 }}>
                View All ({pending.length}) <FaChevronRight style={{ fontSize: '0.6rem' }} />
              </Link>
            </div>
            <div className="hod-card-body" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {pending.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '2rem 1rem', color: '#94A3B8' }}>
                  <FaCheckCircle style={{ fontSize: '2.5rem', color: '#16A34A', marginBottom: 8 }} />
                  <p style={{ margin: 0, fontWeight: 500, fontSize: '0.84rem' }}>All items processed!</p>
                </div>
              ) : (
                pending.slice(0, 3).map(item => {
                  const ps = priorityStyle[item.priority] || priorityStyle.Low;
                  return (
                    <div
                      key={item.id}
                      style={{
                        padding: '0.9rem 1rem',
                        borderRadius: 10,
                        border: '1px solid #E2E8F0',
                        background: '#FAFCFF'
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                        <span style={{ fontSize: '0.7rem', background: '#fff3b8', color: '#594400', border: '1px solid #f6d96b', padding: '2px 8px', borderRadius: 999, fontWeight: 700 }}>
                          {item.type}
                        </span>
                        <span style={{ fontSize: '0.68rem', color: '#94A3B8' }}>{item.submittedDate}</span>
                      </div>
                      <div style={{ fontSize: '0.84rem', fontWeight: 600, color: '#1E293B', marginBottom: 2, lineHeight: 1.3 }}>{item.title}</div>
                      <div style={{ fontSize: '0.72rem', color: '#64748B', marginBottom: 10 }}>by {item.applicant}</div>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button
                          style={{
                            flex: 1, padding: '5px 0', borderRadius: 7,
                            border: 'none', background: '#16A34A', color: 'white',
                            fontSize: '0.78rem', fontWeight: 600, cursor: 'pointer',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4
                          }}
                          onClick={() => handleApproveRequest(item.id, 'Quick approved from Dashboard')}
                        >
                          <FaCheck style={{ fontSize: '0.68rem' }} /> Approve
                        </button>
                        <button
                          style={{
                            padding: '5px 12px', borderRadius: 7,
                            border: '1px solid #DC2626', background: 'transparent', color: '#DC2626',
                            fontSize: '0.78rem', fontWeight: 600, cursor: 'pointer',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4
                          }}
                          onClick={() => handleReturnRequest(item.id, 'Please revise and resubmit')}
                        >
                          <FaTimes style={{ fontSize: '0.68rem' }} /> Return
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
