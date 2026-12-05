import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  BookOpen,
  Layers,
  Users,
  Clock,
  CalendarDays,
  FolderOpen,
  Megaphone,
  FileText,
  CheckSquare,
  History,
  FileBarChart,
  AlertTriangle,
  HelpCircle,
  ClipboardList,
  PenTool,
  Award,
  TrendingUp,
  UserCheck,
  HeartHandshake,
  ShieldAlert,
  Mail,
  Bell,
  FileCheck,
  CalendarOff,
  Briefcase,
  Edit3,
  BarChart2,
  Package,
  BookMarked,
  User,
  LogOut,
  GraduationCap,
  ChevronDown,
  ChevronRight,
  X,
} from 'lucide-react';
import { useFaculty } from '../../data/useFaculty';

const navGroups = [
  {
    id: 'overview',
    label: 'OVERVIEW',
    items: [
      { label: 'Dashboard', path: '/faculty/dashboard', icon: LayoutDashboard },
    ],
  },
  {
    id: 'teaching',
    label: 'TEACHING & CLASSES',
    items: [
      { label: 'My Subjects', path: '/faculty/subjects', icon: BookOpen },
      { label: 'My Classes', path: '/faculty/classes', icon: Layers },
      { label: 'Student Lists', path: '/faculty/students', icon: Users },
      { label: 'Class Timetable', path: '/faculty/timetable', icon: Clock },
      { label: 'Academic Calendar', path: '/faculty/calendar', icon: CalendarDays },
      { label: 'Study Materials', path: '/faculty/materials', icon: FolderOpen },
      { label: 'Announcements', path: '/faculty/announcements', icon: Megaphone },
      { label: 'Assignments', path: '/faculty/assignments', icon: FileText },
    ],
  },
  {
    id: 'attendance',
    label: 'ATTENDANCE',
    items: [
      { label: 'Mark Attendance', path: '/faculty/attendance/mark', icon: CheckSquare },
      { label: 'Attendance History', path: '/faculty/attendance/history', icon: History },
      { label: 'Attendance Reports', path: '/faculty/attendance/reports', icon: FileBarChart },
      { label: 'Attendance Shortage', path: '/faculty/attendance/shortage', icon: AlertTriangle },
    ],
  },
  {
    id: 'assessment',
    label: 'ASSESSMENT & RESULTS',
    items: [
      { label: 'Quizzes & Tests', path: '/faculty/assessments/quizzes', icon: HelpCircle },
      { label: 'Internal Assessments', path: '/faculty/assessments/internal', icon: ClipboardList },
      { label: 'Enter Marks', path: '/faculty/assessments/marks', icon: PenTool },
      { label: 'Assignment Evaluation', path: '/faculty/assessments/evaluation', icon: Award },
      { label: 'Student Performance', path: '/faculty/assessments/performance', icon: TrendingUp },
    ],
  },
  {
    id: 'support',
    label: 'STUDENT SUPPORT',
    items: [
      { label: 'My Advisees', path: '/faculty/support/advisees', icon: UserCheck },
      { label: 'Mentoring', path: '/faculty/support/mentoring', icon: HeartHandshake },
      { label: 'Student Concerns', path: '/faculty/support/concerns', icon: ShieldAlert },
    ],
  },
  {
    id: 'communication',
    label: 'COMMUNICATION',
    items: [
      { label: 'Messages', path: '/faculty/communication/messages', icon: Mail },
      { label: 'Department Notices', path: '/faculty/communication/notices', icon: FileCheck },
      { label: 'Notifications', path: '/faculty/communication/notifications', icon: Bell, badgeKey: 'unreadNotifications' },
    ],
  },
  {
    id: 'requests',
    label: 'REQUESTS & ADMIN',
    items: [
      { label: 'Apply for Leave', path: '/faculty/requests/leave', icon: CalendarOff },
      { label: 'On-Duty Requests', path: '/faculty/requests/onduty', icon: Briefcase },
      { label: 'Attendance Correction', path: '/faculty/requests/correction', icon: Edit3 },
      { label: 'Workload', path: '/faculty/requests/workload', icon: BarChart2 },
      { label: 'Resource Requests', path: '/faculty/requests/resources', icon: Package },
      { label: 'Course Plans', path: '/faculty/requests/course-plans', icon: BookMarked },
    ],
  },
  {
    id: 'reports',
    label: 'REPORTS',
    items: [
      { label: 'All Reports', path: '/faculty/reports', icon: FileBarChart },
    ],
  },
];

export default function FacultySidebar({ isOpen, toggleSidebar }) {
  const { notifications } = useFaculty();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState({});

  const unreadNotifications = notifications.filter(n => n.unread).length;

  const toggleGroup = (id) => {
    setCollapsed(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleLogout = () => {
    localStorage.clear();
    sessionStorage.clear();
    navigate('/', { replace: true });
  };

  return (
    <>
      {isOpen && <div className="fac-backdrop d-lg-none" onClick={toggleSidebar} />}

      <aside className={`fac-sidebar ${isOpen ? 'open' : ''}`}>
        <div className="fac-sidebar-brand">
          <div className="fac-brand-left">
            <div className="fac-brand-icon">
              <GraduationCap size={24} />
            </div>
            <div>
              <h2>SVEC</h2>
              <span>FACULTY PORTAL</span>
            </div>
          </div>

          <button
            type="button"
            className="fac-close-btn d-lg-none"
            onClick={toggleSidebar}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="fac-nav-scroll" aria-label="Faculty Navigation">
          {navGroups.map((group) => {
            const isClosed = !!collapsed[group.id];
            return (
              <div className="fac-group" key={group.id}>
                <button
                  type="button"
                  className="fac-group-toggle"
                  onClick={() => toggleGroup(group.id)}
                >
                  <span>{group.label}</span>
                  {isClosed ? <ChevronRight size={13} /> : <ChevronDown size={13} />}
                </button>

                {!isClosed && (
                  <div className="fac-group-links">
                    {group.items.map(({ label, path, icon: Icon, badgeKey }) => {
                      const badge = badgeKey === 'unreadNotifications' ? unreadNotifications : 0;
                      return (
                        <NavLink
                          key={path}
                          to={path}
                          className={({ isActive }) => `fac-nav-item ${isActive ? 'active' : ''}`}
                          onClick={() => window.innerWidth < 992 && toggleSidebar()}
                        >
                          <div className="fac-nav-item-left">
                            <Icon size={16} />
                            <span className="text-truncate">{label}</span>
                          </div>
                          {badge > 0 && <span className="fac-badge-counter">{badge}</span>}
                        </NavLink>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="fac-sidebar-bottom">
          <NavLink
            to="/faculty/profile"
            className={({ isActive }) => `fac-nav-item ${isActive ? 'active' : ''}`}
            onClick={() => window.innerWidth < 992 && toggleSidebar()}
          >
            <div className="fac-nav-item-left">
              <User size={16} />
              <span>Profile &amp; Settings</span>
            </div>
          </NavLink>
          <button type="button" className="fac-nav-item fac-logout-btn" onClick={handleLogout}>
            <div className="fac-nav-item-left">
              <LogOut size={16} />
              <span>Logout</span>
            </div>
          </button>
        </div>
      </aside>
    </>
  );
}
