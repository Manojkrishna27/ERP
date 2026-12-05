import { useState } from 'react';
import { History } from 'lucide-react';
import { useFaculty } from '../../data/useFaculty';

export default function FacultyAttendanceHistory() {
  const { attendanceHistory, subjects } = useFaculty();
  const [subjFilter, setSubjFilter] = useState('ALL');
  const [secFilter, setSecFilter] = useState('ALL');

  const filtered = attendanceHistory.filter(a => {
    return (subjFilter === 'ALL' || a.subjectCode === subjFilter) && (secFilter === 'ALL' || a.section === secFilter);
  });

  return (
    <div className="fac-page">
      <div className="fac-welcome">
        <div>
          <span className="fac-eyebrow">ATTENDANCE MANAGEMENT</span>
          <h1>Attendance History</h1>
          <p>Date-wise, subject-wise, and section-wise submitted attendance records.</p>
        </div>
      </div>

      <div className="fac-card">
        <div className="fac-card-header">
          <span className="fac-card-title"><History size={17} style={{ color: '#bd941d' }} /> Attendance Log ({filtered.length})</span>
          <div className="d-flex gap-2 flex-wrap">
            <select className="form-select form-select-sm" style={{ width: 'auto' }} value={subjFilter} onChange={(e) => setSubjFilter(e.target.value)}>
              <option value="ALL">All Subjects</option>
              {subjects.map(s => <option key={s.id} value={s.code}>{s.code}</option>)}
            </select>
            <select className="form-select form-select-sm" style={{ width: 'auto' }} value={secFilter} onChange={(e) => setSecFilter(e.target.value)}>
              <option value="ALL">All Sections</option>
              <option value="CSE-A">CSE-A</option>
              <option value="CSE-B">CSE-B</option>
            </select>
          </div>
        </div>
        <div className="table-responsive">
          <table className="fac-table">
            <thead>
              <tr><th>Date</th><th>Subject</th><th>Class</th><th>Section</th><th>Total</th><th>Present</th><th>Absent</th><th>Percentage</th><th>Status</th></tr>
            </thead>
            <tbody>
              {filtered.map(a => {
                const pct = a.total ? Math.round((a.present / a.total) * 100) : 0;
                return (
                  <tr key={a.id}>
                    <td style={{ fontWeight: 600 }}>{a.date}</td>
                    <td><span className="fac-badge fac-badge-gold">{a.subjectCode}</span></td>
                    <td>{a.className}</td>
                    <td>{a.section}</td>
                    <td>{a.total}</td>
                    <td style={{ color: '#29935c', fontWeight: 700 }}>{a.present}</td>
                    <td style={{ color: '#c14c4c', fontWeight: 700 }}>{a.absent}</td>
                    <td style={{ fontWeight: 700 }}>{pct}%</td>
                    <td><span className="fac-badge fac-badge-green">{a.status}</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
