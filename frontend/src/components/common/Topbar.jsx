
import {
  Search,
  Bell,
  ChevronDown,
  Menu,
} from "lucide-react";

import "./Topbar.css";

function Topbar({ onToggleSidebar }) {
  return (
    <header className="student-topbar">
      <button
        type="button"
        className="mobile-menu-button"
        onClick={onToggleSidebar}
        aria-label="Open menu"
      >
        <Menu size={22} />
      </button>

      <div className="topbar-search">
        <Search size={18} />
        <input
          type="text"
          placeholder="Search anything..."
        />
      </div>

      <div className="topbar-actions">
        <button className="notification-button" aria-label="Notifications">
          <Bell size={20} />
          <span className="notification-dot"></span>
        </button>

        <div className="topbar-profile">
          <div className="profile-avatar">S</div>

          <div className="profile-details">
            <strong>Student Name</strong>
            <span>Student</span>
          </div>

          <ChevronDown size={16} />
        </div>
      </div>
    </header>
  );
}

export default Topbar;
