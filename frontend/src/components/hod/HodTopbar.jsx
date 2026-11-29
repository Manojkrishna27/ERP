import React, { useState } from 'react';
import {
  FaBars,
  FaBell,
  FaCalendarAlt,
  FaChevronDown
} from 'react-icons/fa';
import { useHod } from '../../data/HodContext';
import { Link } from 'react-router-dom';

export default function HodTopbar({ toggleSidebar, title, subtitle }) {
  const { departmentInfo, alerts } = useHod();
  const [showAlerts, setShowAlerts] = useState(false);

  const today = new Date().toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });

  return (
    <header className="hod-topbar">

      {/* LEFT: Hamburger + Page Title */}
      <div className="d-flex align-items-center gap-3 min-w-0">
        <button
          className="btn hod-menu-toggle d-lg-none flex-shrink-0"
          onClick={toggleSidebar}
        >
          <FaBars />
        </button>
        <div className="min-w-0">
          <h1 className="hod-topbar-title text-truncate">{title}</h1>
          <p className="hod-topbar-subtitle text-truncate">{subtitle}</p>
        </div>
      </div>

      {/* RIGHT: Date + Alerts + Profile */}
      <div className="d-flex align-items-center gap-2 flex-shrink-0">

        {/* Date chip */}
        <div className="hod-quick-date d-none d-md-flex">
          <FaCalendarAlt style={{ color: '#dcae18', fontSize: '0.78rem' }} />
          <span>{today}</span>
          <span
            className="ms-2"
            style={{
              fontSize: '0.68rem',
              fontWeight: 700,
              padding: '2px 8px',
              borderRadius: '999px',
              background: '#DCFCE7',
              color: '#16A34A',
              border: '1px solid rgba(22,163,74,0.2)'
            }}
          >
            Sem Active
          </span>
        </div>

        {/* Notifications Bell */}
        <div className="position-relative">
          <button
            className="btn hod-alert-btn"
            onClick={() => setShowAlerts(prev => !prev)}
          >
            <FaBell style={{ fontSize: '0.95rem' }} />
            {alerts.length > 0 && (
              <span
                className="position-absolute"
                style={{
                  top: 6, right: 6,
                  width: 8, height: 8,
                  borderRadius: '50%',
                  background: '#DC2626',
                  border: '2px solid white',
                  display: 'block'
                }}
              />
            )}
          </button>

          {/* Alert dropdown */}
          {showAlerts && (
            <div
              className="position-absolute bg-white border rounded-3 shadow-lg p-0"
              style={{ top: '110%', right: 0, width: 340, maxWidth: 'calc(100vw - 24px)', zIndex: 2000, borderColor: '#f6d96b' }}
            >
              <div className="px-3 py-2 border-bottom d-flex justify-content-between align-items-center" style={{ background: '#fffcf2' }}>
                <span style={{ fontSize: '0.84rem', fontWeight: 700, color: '#10234a' }}>
                  Department Alerts ({alerts.length})
                </span>
                <button className="btn btn-sm btn-link p-0 text-muted small" onClick={() => setShowAlerts(false)}>
                  Dismiss
                </button>
              </div>
              {alerts.map(a => (
                <div key={a.id} className="px-3 py-2 border-bottom" style={{ fontSize: '0.8rem' }}>
                  <div className="d-flex justify-content-between align-items-start mb-1">
                    <span
                      className="fw-bold"
                      style={{
                        color: a.type === 'danger' ? '#DC2626' : a.type === 'warning' ? '#D97706' : '#594400',
                        fontSize: '0.78rem'
                      }}
                    >
                      {a.category}
                    </span>
                    <span className="text-muted" style={{ fontSize: '0.68rem' }}>{a.time}</span>
                  </div>
                  <p className="mb-0 text-dark" style={{ fontSize: '0.78rem', lineHeight: 1.4 }}>{a.title}</p>
                </div>
              ))}
              <div className="px-3 py-2 text-center">
                <Link
                  to="/hod/dashboard"
                  className="text-decoration-none"
                  style={{ fontSize: '0.78rem', color: '#594400', fontWeight: 700 }}
                  onClick={() => setShowAlerts(false)}
                >
                  View All on Dashboard →
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Profile pill */}
        <div className="hod-profile-pill d-none d-sm-flex">
          <div className="hod-avatar-sm">KR</div>
          <div>
            <div className="hod-profile-name">Dr. K. S. Ramanathan</div>
            <div className="hod-profile-status">
              <span className="hod-status-dot online" />
              In Office
            </div>
          </div>
          <FaChevronDown style={{ fontSize: '0.65rem', color: '#94A3B8', marginLeft: 2 }} />
        </div>

      </div>
    </header>
  );
}
