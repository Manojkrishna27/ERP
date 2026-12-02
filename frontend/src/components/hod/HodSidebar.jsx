import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  BookOpen,
  Users,
  UserCheck,
  ClipboardCheck,
  BarChart3,
  MessageSquare,
  LogOut,
  GraduationCap,
  X,
} from 'lucide-react';
import { useHod } from '../../data/HodContext';

const navLinks = [
  { label: 'Dashboard',          path: '/hod/dashboard',     icon: LayoutDashboard },
  { label: 'Academics',          path: '/hod/academics',     icon: BookOpen },
  { label: 'Faculty Management', path: '/hod/faculty',       icon: Users },
  { label: 'Student Oversight',  path: '/hod/students',      icon: UserCheck },
  { label: 'Approvals',          path: '/hod/approvals',     icon: ClipboardCheck, badgeKey: 'pendingApprovalsCount' },
  { label: 'Reports',            path: '/hod/reports',       icon: BarChart3 },
  { label: 'Communication',      path: '/hod/communication', icon: MessageSquare },
];

export default function HodSidebar({ isOpen, toggleSidebar }) {
  const { departmentInfo } = useHod();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    sessionStorage.clear();
    navigate('/', { replace: true });
  };

  return (
    <>
      {isOpen && <div className="hod-backdrop d-lg-none" onClick={toggleSidebar} />}

      <aside className={`hod-sidebar ${isOpen ? 'open' : ''}`}>
        {/* Brand Header (Exact Student Portal Sidebar Style) */}
        <div className="hod-sidebar-brand">
          <div className="hod-brand-left">
            <div className="hod-brand-icon">
              <GraduationCap size={28} />
            </div>
            <div>
              <h2>SVEC</h2>
              <span>HOD PORTAL</span>
            </div>
          </div>

          <button
            type="button"
            className="hod-close-btn d-lg-none"
            onClick={toggleSidebar}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <div className="hod-sidebar-section-title">MAIN MENU</div>

        {/* Navigation */}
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
                <div className="hod-nav-item-left">
                  <Icon size={19} />
                  <span>{label}</span>
                </div>
                {badge > 0 && <span className="hod-badge-counter">{badge}</span>}
              </NavLink>
            );
          })}
        </nav>

        {/* Bottom Logout */}
        <div className="hod-sidebar-bottom">
          <button
            type="button"
            className="hod-nav-item hod-logout-btn"
            onClick={handleLogout}
          >
            <div className="hod-nav-item-left">
              <LogOut size={19} />
              <span>Logout</span>
            </div>
          </button>
        </div>
      </aside>
    </>
  );
}
