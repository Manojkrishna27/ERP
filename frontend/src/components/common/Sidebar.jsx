
import {
  LayoutDashboard,
  BookOpen,
  CalendarCheck,
  Wallet,
  UserRound,
  MessageSquare,
  BriefcaseBusiness,
  Settings,
  LogOut,
  GraduationCap,
  X,
} from "lucide-react";

import { NavLink } from "react-router-dom";
import "./Sidebar.css";

const menuItems = [
  { name: "Dashboard", path: "/student/dashboard", icon: LayoutDashboard },
  { name: "Academics", path: "/student/academics", icon: BookOpen },
  { name: "Attendance & Leave", path: "/student/attendance", icon: CalendarCheck },
  { name: "Fees & Finance", path: "/student/fees", icon: Wallet },
  { name: "Student Services", path: "/student/services", icon: UserRound },
  { name: "Communication", path: "/student/communication", icon: MessageSquare },
  { name: "Career & Campus", path: "/student/career", icon: BriefcaseBusiness },
];

function Sidebar({ onLogout, isOpen = false, onClose }) {
  return (
    <>
      {isOpen && <div className="student-sidebar-backdrop" onClick={onClose} />}
      <aside className={`student-sidebar ${isOpen ? "open" : ""}`}>
        <div className="sidebar-brand">
          <div className="brand-icon">
            <GraduationCap size={28} />
          </div>

          <div>
            <h2>SVEC</h2>
            <span>STUDENT PORTAL</span>
          </div>

          {onClose && (
            <button
              type="button"
              className="sidebar-close-btn"
              onClick={onClose}
              aria-label="Close menu"
            >
              <X size={20} />
            </button>
          )}
        </div>

      <div className="sidebar-section-title">MAIN MENU</div>

      <nav className="sidebar-navigation">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? "active" : ""}`
              }
              onClick={() => window.innerWidth < 992 && onClose?.()}
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <NavLink
          to="/student/settings"
          className="sidebar-link"
          onClick={() => window.innerWidth < 992 && onClose?.()}
        >
          <Settings size={19} />
          <span>Settings</span>
        </NavLink>

        <button
          type="button"
          className="sidebar-link logout-link"
          onClick={onLogout}
        >
          <LogOut size={19} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
    </>
  );
}

export default Sidebar;
