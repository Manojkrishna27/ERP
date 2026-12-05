import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { CheckCircle2, Info, AlertTriangle, X } from 'lucide-react';
import FacultySidebar from '../faculty/FacultySidebar';
import FacultyTopbar from '../faculty/FacultyTopbar';
import { useFaculty } from '../../data/useFaculty';
import './FacultyLayout.css';

export default function FacultyLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { toast, setToast } = useFaculty();

  const toggleSidebar = () => setSidebarOpen(prev => !prev);

  return (
    <div className="fac-root">
      <FacultySidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />

      <div className="fac-main-wrapper">
        <FacultyTopbar toggleSidebar={toggleSidebar} />

        <main className="fac-content-body">
          <Outlet />
        </main>
      </div>

      {toast && (
        <div className="fac-toast" role="status" aria-live="polite">
          {toast.type === 'warning' ? (
            <AlertTriangle size={18} style={{ color: '#f5c842', flexShrink: 0 }} />
          ) : toast.type === 'info' ? (
            <Info size={18} style={{ color: '#f5c842', flexShrink: 0 }} />
          ) : (
            <CheckCircle2 size={18} style={{ color: '#f5c842', flexShrink: 0 }} />
          )}
          <span className="flex-grow-1">{toast.message}</span>
          <button
            type="button"
            className="btn btn-sm p-0 text-white-50"
            onClick={() => setToast(null)}
            aria-label="Dismiss notification"
          >
            <X size={15} />
          </button>
        </div>
      )}
    </div>
  );
}
