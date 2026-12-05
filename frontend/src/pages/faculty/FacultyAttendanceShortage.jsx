import { useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import { useFaculty } from '../../data/useFaculty';

export default function FacultyAttendanceShortage() {
  const { students } = useFaculty();
  const [threshold, setThreshold] = useState(75);

  const shortageList = students.filter(s => s.attendance < threshold);

  return (
    <div className="fac-page">
      <div className="fac-welcome">
        <div>
          <span className="fac-eyebrow">ATTENDANCE MANAGEMENT</span>
          <h1>Attendance Shortage</h1>
          <p>Identify students below or approaching the configured attendance threshold.</p>
        </div>

        <div className="d-flex align-items-center gap-2">
          <label className="form-label mb-0">Threshold %:</label>
          <select className="form-select form-select-sm" style={{ width: 'auto' }} value={threshold} onChange={(e) => setThreshold(Number(e.target.value))}>
            <option value={75}>Below 75% (Shortage)</option>
            <option value={80}>Below 80% (Approaching)</option>
          </select>
        </div>
      </div>

      <div className="fac-card">
        <div className="fac-card-header">
          <span className="fac-card-title"><AlertTriangle size={17} style={{ color: '#c14c4c' }} /> Shortage List ({shortageList.length} Students)</span>
        </div>
        <div className="table-responsive">
          <table className="fac-table">
            <thead>
              <tr><th>Reg No</th><th>Student Name</th><th>Section</th><th>Attended / Total</th><th>Attendance %</th><th>Shortage Status</th></tr>
            </thead>
            <tbody>
              {shortageList.map(st => (
                <tr key={st.id}>
                  <td style={{ fontWeight: 700 }}>{st.regNo}</td>
                  <td>{st.name}</td>
                  <td><span className="fac-badge fac-badge-navy">{st.section}</span></td>
                  <td>{st.attendedClasses} / {st.totalClasses}</td>
                  <td style={{ fontWeight: 700, color: st.attendance < 75 ? '#c14c4c' : '#d58b35' }}>{st.attendance}%</td>
                  <td>
                    <span className={`fac-badge ${st.attendance < 75 ? 'fac-badge-red' : 'fac-badge-amber'}`}>
                      {st.attendance < 75 ? 'Critical Shortage (<75%)' : 'Approaching Threshold'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
