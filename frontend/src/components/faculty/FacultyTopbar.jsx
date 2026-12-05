import { useState } from 'react';
import { Search, Bell, ChevronDown, Menu, User, LogOut } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useFaculty } from '../../data/useFaculty';

const quickLinks = [
  { label: 'Dashboard', path: '/faculty/dashboard' },
  { label: 'My Subjects', path: '/faculty/subjects' },
  { label: 'Mark Attendance', path: '/faculty/attendance/mark' },
  { label: 'Enter Marks', path: '/faculty/assessments/marks' },
  { label: 'Assignments', path: '/faculty/assignments' },
  { label: 'Study Materials', path: '/faculty/materials' },
  { label: 'Mentoring', path: '/faculty/support/mentoring' },
  { label: 'Reports', path: '/faculty/reports' },
];

export default function FacultyTopbar({ toggleSidebar }) {
  const {
    profile,
    academicYear,
    setAcademicYear,
    selectedSemester,
    setSelectedSemester,
    globalSearch,
    setGlobalSearch,
    notifications,
    markNotificationRead,
  } = useFaculty();

  const navigate = useNavigate();
  const [showNotif, setShowNotif] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const unreadCount = notifications.filter(n => n.unread).length;

  const searchMatches = globalSearch.trim()
    ? quickLinks.filter(q => q.label.toLowerCase().includes(globalSearch.toLowerCase()))
    : [];

  const handleLogout = () => {
    localStorage.clear();
    sessionStorage.clear();
    navigate('/', { replace: true });
  };

  return (
    <header className="fac-topbar">
      <div className="fac-topbar-left">
        <button
          type="button"
          className="fac-mobile-menu-button"
          onClick={toggleSidebar}
          aria-label="Open menu"
        >
          <Menu size={22} />
        </button>

        <div className="fac-topbar-search">
          <Search size={16} />
          <input
            type="text"
            placeholder="Search modules, subjects, students..."
            value={globalSearch}
            onChange={(e) => setGlobalSearch(e.target.value)}
          />
          {searchMatches.length > 0 && (
            <div
              className="position-absolute bg-white border rounded-3 shadow-sm p-1"
              style={{ top: '110%', left: 0, right: 0, zIndex: 2100, borderColor: '#e9edf4' }}
            >
              {searchMatches.map(m => (
                <button
                  key={m.path}
                  type="button"
                  className="btn btn-sm w-100 text-start"
                  style={{ fontSize: '12px', color: '#172b4d' }}
                  onClick={() => {
                    navigate(m.path);
                    setGlobalSearch('');
                  }}
                >
                  Go to {m.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="fac-topbar-actions">
        <select
          className="fac-topbar-select"
          aria-label="Academic Year"
          value={academicYear}
          onChange={(e) => setAcademicYear(e.target.value)}
        >
          <option value="2026 - 2027">AY 2026 - 2027</option>
          <option value="2025 - 2026">AY 2025 - 2026</option>
        </select>

        <select
          className="fac-topbar-select"
          aria-label="Semester"
          value={selectedSemester}
          onChange={(e) => setSelectedSemester(e.target.value)}
        >
          <option value="ALL">All Semesters</option>
          <option value="Sem 4">Semester 4</option>
          <option value="Sem 6">Semester 6</option>
          <option value="Sem 8">Semester 8</option>
        </select>

        {/* Notifications */}
        <div className="position-relative">
          <button
            type="button"
            className="fac-notification-button"
            onClick={() => {
              setShowNotif(prev => !prev);
              setShowProfileMenu(false);
            }}
            aria-label="Notifications"
          >
            <Bell size={20} />
            {unreadCount > 0 && <span className="fac-notification-dot" />}
          </button>

          {showNotif && (
            <div
              className="position-absolute bg-white border rounded-3 shadow-lg p-0"
              style={{ top: '130%', right: 0, width: 320, maxWidth: 'calc(100vw - 24px)', zIndex: 2050, borderColor: '#e9edf4' }}
            >
              <div className="px-3 py-2 border-bottom d-flex justify-content-between align-items-center" style={{ background: '#f9fafc' }}>
                <span style={{ fontSize: '12.5px', fontWeight: 700, color: '#10264b' }}>
                  Notifications ({unreadCount} unread)
                </span>
                <button
                  type="button"
                  className="btn btn-sm btn-link p-0 text-decoration-none text-muted"
                  style={{ fontSize: '11px' }}
                  onClick={() => setShowNotif(false)}
                >
                  Close
                </button>
              </div>
              {notifications.slice(0, 4).map(n => (
                <div
                  key={n.id}
                  className="px-3 py-2 border-bottom"
                  style={{ background: n.unread ? '#fffdf5' : '#ffffff', cursor: 'pointer' }}
                  onClick={() => {
                    markNotificationRead(n.id);
                    setShowNotif(false);
                    navigate(n.link);
                  }}
                >
                  <div className="d-flex justify-content-between align-items-center mb-1">
                    <span style={{ fontSize: '11px', fontWeight: 700, color: '#bd941d' }}>{n.category}</span>
                    <span style={{ fontSize: '10px', color: '#8793a8' }}>{n.time}</span>
                  </div>
                  <div style={{ fontSize: '12px', fontWeight: 600, color: '#172b4d' }}>{n.title}</div>
                </div>
              ))}
              <div className="px-3 py-2 text-center">
                <Link
                  to="/faculty/communication/notifications"
                  className="text-decoration-none"
                  style={{ fontSize: '12px', fontWeight: 700, color: '#9b761e' }}
                  onClick={() => setShowNotif(false)}
                >
                  View All Notifications →
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Profile Menu */}
        <div className="position-relative">
          <button
            type="button"
            className="fac-topbar-profile"
            onClick={() => {
              setShowProfileMenu(prev => !prev);
              setShowNotif(false);
            }}
          >
            <div className="fac-profile-avatar">{profile.initials}</div>
            <div className="fac-profile-details">
              <strong>{profile.name}</strong>
              <span>{profile.designation}</span>
            </div>
            <ChevronDown size={15} />
          </button>

          {showProfileMenu && (
            <div
              className="position-absolute bg-white border rounded-3 shadow-lg py-1"
              style={{ top: '125%', right: 0, width: 210, zIndex: 2050, borderColor: '#e9edf4' }}
            >
              <div className="px-3 py-2 border-bottom">
                <div style={{ fontSize: '12px', fontWeight: 700, color: '#10264b' }}>{profile.name}</div>
                <div style={{ fontSize: '11px', color: '#8290a6' }}>{profile.empId} · {profile.deptCode}</div>
              </div>
              <button
                type="button"
                className="btn btn-sm w-100 text-start px-3 py-2 d-flex align-items-center gap-2"
                style={{ fontSize: '12.5px', color: '#263956' }}
                onClick={() => {
                  setShowProfileMenu(false);
                  navigate('/faculty/profile');
                }}
              >
                <User size={14} /> Profile &amp; Settings
              </button>
              <button
                type="button"
                className="btn btn-sm w-100 text-start px-3 py-2 d-flex align-items-center gap-2 text-danger"
                style={{ fontSize: '12.5px' }}
                onClick={handleLogout}
              >
                <LogOut size={14} /> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
