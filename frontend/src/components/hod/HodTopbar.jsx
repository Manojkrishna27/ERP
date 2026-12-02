import React, { useState } from 'react';
import { Search, Bell, ChevronDown, Menu } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useHod } from '../../data/HodContext';

export default function HodTopbar({ toggleSidebar }) {
  const { alerts } = useHod();
  const [showAlerts, setShowAlerts] = useState(false);

  return (
    <header className="hod-topbar">
      {/* Left: Mobile Menu Button + Search Bar (Exact Student Portal Topbar) */}
      <div className="hod-topbar-left">
        <button
          type="button"
          className="hod-mobile-menu-button"
          onClick={toggleSidebar}
          aria-label="Open menu"
        >
          <Menu size={22} />
        </button>

        <div className="hod-topbar-search">
          <Search size={18} />
          <input type="text" placeholder="Search anything..." />
        </div>
      </div>

      {/* Right: Notifications + Profile */}
      <div className="hod-topbar-actions">
        <div className="position-relative">
          <button
            type="button"
            className="hod-notification-button"
            onClick={() => setShowAlerts(prev => !prev)}
            aria-label="Notifications"
          >
            <Bell size={20} />
            {alerts.length > 0 && <span className="hod-notification-dot" />}
          </button>

          {showAlerts && (
            <div
              className="position-absolute bg-white border rounded-3 shadow-lg p-0"
              style={{
                top: '130%',
                right: 0,
                width: 330,
                maxWidth: 'calc(100vw - 24px)',
                zIndex: 2000,
                borderColor: '#e9edf4',
              }}
            >
              <div
                className="px-3 py-2 border-bottom d-flex justify-content-between align-items-center"
                style={{ background: '#f9fafc' }}
              >
                <span style={{ fontSize: '13px', fontWeight: 700, color: '#10264b' }}>
                  Department Alerts ({alerts.length})
                </span>
                <button
                  type="button"
                  className="btn btn-sm btn-link p-0 text-muted text-decoration-none"
                  style={{ fontSize: '11px' }}
                  onClick={() => setShowAlerts(false)}
                >
                  Dismiss
                </button>
              </div>
              {alerts.map(a => (
                <div key={a.id} className="px-3 py-2 border-bottom" style={{ fontSize: '12px' }}>
                  <div className="d-flex justify-content-between align-items-start mb-1">
                    <span
                      className="fw-bold"
                      style={{
                        color: a.type === 'danger' ? '#c14c4c' : a.type === 'warning' ? '#d58b35' : '#bd941d',
                        fontSize: '11px',
                      }}
                    >
                      {a.category}
                    </span>
                    <span style={{ fontSize: '10px', color: '#8793a8' }}>{a.time}</span>
                  </div>
                  <p className="mb-0" style={{ fontSize: '12px', color: '#263956', lineHeight: 1.4 }}>
                    {a.title}
                  </p>
                </div>
              ))}
              <div className="px-3 py-2 text-center">
                <Link
                  to="/hod/dashboard"
                  className="text-decoration-none"
                  style={{ fontSize: '12px', color: '#a47d15', fontWeight: 700 }}
                  onClick={() => setShowAlerts(false)}
                >
                  View All on Dashboard →
                </Link>
              </div>
            </div>
          )}
        </div>

        <div className="hod-topbar-profile">
          <div className="hod-profile-avatar">KR</div>
          <div className="hod-profile-details">
            <strong>Dr. K. S. Ramanathan</strong>
            <span>Head of Department</span>
          </div>
          <ChevronDown size={16} />
        </div>
      </div>
    </header>
  );
}
