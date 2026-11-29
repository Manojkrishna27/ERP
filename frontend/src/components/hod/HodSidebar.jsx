import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  FaChartPie,
  FaBookOpen,
  FaChalkboardTeacher,
  FaUserGraduate,
  FaClipboardCheck,
  FaChartBar,
  FaBullhorn,
  FaTimes,
  FaSignOutAlt,
  FaUniversity
} from 'react-icons/fa';
import collegeLogo from '../../assets/images/college-logo.png';
import { useHod } from '../../data/HodContext';

const navLinks = [
  { label: 'Dashboard',           path: '/hod/dashboard',     icon: FaChartPie },
  { label: 'Academics',           path: '/hod/academics',     icon: FaBookOpen },
  { label: 'Faculty Management',  path: '/hod/faculty',       icon: FaChalkboardTeacher },
  { label: 'Student Oversight',   path: '/hod/students',      icon: FaUserGraduate },
  { label: 'Approvals',           path: '/hod/approvals',     icon: FaClipboardCheck, badgeKey: 'pendingApprovalsCount' },
  { label: 'Reports',             path: '/hod/reports',       icon: FaChartBar },
  { label: 'Communication',       path: '/hod/communication', icon: FaBullhorn },
];

export default function HodSidebar({ isOpen, toggleSidebar }) {
  const { departmentInfo } = useHod();

  return (
    <>
      {isOpen && <div className="hod-backdrop" onClick={toggleSidebar} />}

      <aside className={`hod-sidebar ${isOpen ? 'open' : ''}`}>

        {/* ── BRAND HEADER ── */}
        <div className="hod-sidebar-header">
          <div className="d-flex align-items-center gap-2">
            <img src={collegeLogo} alt="SVEC Logo" className="hod-logo-img" />
            <div>
              <div className="hod-brand-title">SVEC ERP</div>
              <div className="hod-brand-sub">Academic Suite</div>
            </div>
          </div>
          <button
            className="btn btn-sm btn-link hod-close-btn d-lg-none p-1"
            onClick={toggleSidebar}
            style={{ color: '#94A3B8' }}
          >
            <FaTimes />
          </button>
        </div>

        {/* ── DEPARTMENT CHIP ── */}
        <div className="hod-dept-tag">
          <FaUniversity style={{ color: '#ffc817', fontSize: '1rem', flexShrink: 0 }} />
          <div>
            <div className="hod-dept-name">{departmentInfo.code} — HOD Portal</div>
            <span className="hod-dept-sem">{departmentInfo.currentSemester} · AY {departmentInfo.academicYear}</span>
          </div>
        </div>

        {/* ── NAVIGATION ── */}
        <nav className="hod-nav-links">
          {navLinks.map(({ label, path, icon: Icon, badgeKey }) => {
            const badge = badgeKey ? departmentInfo.stats[badgeKey] : null;
            return (
              <NavLink
                key={path}
                to={path}
                className={({ isActive }) => `hod-nav-item ${isActive ? 'active' : ''}`}
                onClick={() => window.innerWidth < 992 && toggleSidebar()}
              >
                <div className="d-flex align-items-center gap-3">
                  <Icon className="hod-nav-icon" />
                  <span>{label}</span>
                </div>
                {badge > 0 && <span className="hod-badge-counter">{badge}</span>}
              </NavLink>
            );
          })}
        </nav>

        {/* ── FOOTER / USER ── */}
        <div className="hod-sidebar-footer">
          <div className="hod-user-info">
            <div className="hod-avatar">KR</div>
            <div className="hod-user-meta">
              <span className="hod-user-name">Dr. K. S. Ramanathan</span>
              <span className="hod-user-role">Head of Department · CSE</span>
            </div>
          </div>
          <NavLink to="/" className="hod-logout-link">
            <FaSignOutAlt />
            Sign Out
          </NavLink>
        </div>
      </aside>
    </>
  );
}
