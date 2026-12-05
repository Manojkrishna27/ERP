import { BarChart2, Clock, BookOpen } from 'lucide-react';
import { useFaculty } from '../../data/useFaculty';

export default function FacultyWorkload() {
  const { subjects, timetable } = useFaculty();
  const totalHours = subjects.reduce((acc, s) => acc + s.weeklyHours, 0);
  const labHours = subjects.filter(s => s.type === 'Laboratory').reduce((acc, s) => acc + s.weeklyHours, 0);

  return (
    <div className="fac-page">
      <div className="fac-welcome">
        <div>
          <span className="fac-eyebrow">REQUESTS &amp; ADMINISTRATION</span>
          <h1>Faculty Workload</h1>
          <p>Weekly teaching hours, laboratory hours, and assigned class distribution.</p>
        </div>
      </div>

      <div className="fac-stats-grid">
        <div className="fac-kpi-card"><div className="fac-kpi-icon gold"><BarChart2 size={20} /></div><div><p>TOTAL WEEKLY HOURS</p><h2>{totalHours} hrs</h2><span>Max norm: 18 hrs/wk</span></div></div>
        <div className="fac-kpi-card"><div className="fac-kpi-icon blue"><BookOpen size={20} /></div><div><p>THEORY HOURS</p><h2>{totalHours - labHours} hrs</h2><span>Lecture sessions</span></div></div>
        <div className="fac-kpi-card"><div className="fac-kpi-icon green"><Clock size={20} /></div><div><p>LABORATORY HOURS</p><h2>{labHours} hrs</h2><span>{timetable.length} weekly periods</span></div></div>
      </div>

      <div className="fac-card">
        <div className="fac-card-header">
          <span className="fac-card-title">Subject-wise Workload Breakdown</span>
        </div>
        <div className="table-responsive">
          <table className="fac-table">
            <thead><tr><th>Code</th><th>Subject Name</th><th>Type</th><th>Sections</th><th>Credits</th><th>Weekly Hours</th></tr></thead>
            <tbody>
              {subjects.map(s => (
                <tr key={s.id}>
                  <td style={{ fontWeight: 700 }}>{s.code}</td>
                  <td>{s.name}</td>
                  <td>{s.type}</td>
                  <td>{s.sections.join(', ')}</td>
                  <td>{s.credits}</td>
                  <td style={{ fontWeight: 700, color: '#10264b' }}>{s.weeklyHours} hrs/wk</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
