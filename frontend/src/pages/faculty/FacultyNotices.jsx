import { FileCheck } from 'lucide-react';
import { useFaculty } from '../../data/useFaculty';

export default function FacultyNotices() {
  const { departmentNotices } = useFaculty();

  return (
    <div className="fac-page">
      <div className="fac-welcome">
        <div>
          <span className="fac-eyebrow">COMMUNICATION</span>
          <h1>Department Notices</h1>
          <p>Circulars, meeting notices, and academic updates from the HOD and administration.</p>
        </div>
      </div>

      <div className="fac-card">
        <div className="fac-card-header">
          <span className="fac-card-title"><FileCheck size={17} style={{ color: '#bd941d' }} /> Official Notices ({departmentNotices.length})</span>
        </div>
        <div className="fac-card-body d-flex flex-column gap-3">
          {departmentNotices.map(n => (
            <div key={n.id} className="p-3 rounded-3" style={{ background: '#f9fafc', border: '1px solid #e9edf4' }}>
              <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-2">
                <div className="d-flex gap-2">
                  <span className={`fac-badge ${n.priority === 'Urgent' ? 'fac-badge-red' : n.priority === 'Important' ? 'fac-badge-amber' : 'fac-badge-gold'}`}>{n.priority}</span>
                  <span className="fac-badge fac-badge-navy">{n.category}</span>
                </div>
                <span style={{ fontSize: '11.5px', color: '#8290a6' }}>{n.date} · {n.from}</span>
              </div>
              <div style={{ fontWeight: 700, fontSize: '14px', color: '#10264b', marginBottom: 4 }}>{n.title}</div>
              <p style={{ fontSize: '12.5px', color: '#53627b', margin: 0 }}>{n.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
