import { Link } from 'react-router-dom';
import { UserCheck, HeartHandshake } from 'lucide-react';
import { useFaculty } from '../../data/useFaculty';

export default function FacultyAdvisees() {
  const { students, mentoringRecords } = useFaculty();
  const advisees = students.filter(s => s.isAdvisee);

  return (
    <div className="fac-page">
      <div className="fac-welcome">
        <div>
          <span className="fac-eyebrow">STUDENT SUPPORT</span>
          <h1>My Advisees</h1>
          <p>Assigned mentees, attendance &amp; academic standing, and mentoring follow-ups.</p>
        </div>
        <Link to="/faculty/support/mentoring" className="fac-btn fac-btn-primary">
          <HeartHandshake size={16} /> Log Mentoring Session
        </Link>
      </div>

      <div className="fac-card">
        <div className="fac-card-header">
          <span className="fac-card-title"><UserCheck size={17} style={{ color: '#bd941d' }} /> Assigned Advisees ({advisees.length})</span>
        </div>
        <div className="table-responsive">
          <table className="fac-table">
            <thead>
              <tr><th>Reg No</th><th>Student Name</th><th>Section</th><th>Attendance</th><th>CGPA</th><th>Latest Mentoring</th><th>Status</th></tr>
            </thead>
            <tbody>
              {advisees.map(st => {
                const latest = mentoringRecords.find(m => m.studentRegNo === st.regNo);
                return (
                  <tr key={st.id}>
                    <td style={{ fontWeight: 700 }}>{st.regNo}</td>
                    <td style={{ fontWeight: 600 }}>{st.name}</td>
                    <td><span className="fac-badge fac-badge-navy">{st.section}</span></td>
                    <td style={{ fontWeight: 700, color: st.attendance < 75 ? '#c14c4c' : '#29935c' }}>{st.attendance}%</td>
                    <td>{st.cgpa}</td>
                    <td style={{ fontSize: '12px', color: '#53627b' }}>{latest ? `${latest.date} · ${latest.category}` : 'No session yet'}</td>
                    <td>
                      <span className={`fac-badge ${st.status === 'Good' ? 'fac-badge-green' : st.status === 'Borderline' ? 'fac-badge-amber' : 'fac-badge-red'}`}>
                        {st.status}
                      </span>
                    </td>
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
