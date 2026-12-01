
import { Outlet, useNavigate } from "react-router-dom";

import Sidebar from "../components/common/Sidebar";
import Topbar from "../components/common/Topbar";

import "./StudentLayout.css";

function StudentLayout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear login information
    localStorage.clear();
    sessionStorage.clear();

    // Navigate to Login page
    navigate("/", { replace: true });
  };

  return (
    <div className="student-layout">
      <Sidebar onLogout={handleLogout} />

      <div className="student-main">
        <Topbar />

        <main className="student-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default StudentLayout;
