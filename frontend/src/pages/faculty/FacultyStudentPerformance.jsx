import { TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useFaculty } from '../../data/useFaculty';

const subjectPerfData = [
  { subject: 'CS601 (CSE-A)', avg: 78.8, passRate: 92 },
  { subject: 'CS601 (CSE-B)', avg: 74.2, passRate: 86 },
  { subject: 'CS402 (CSE-A)', avg: 80.4, passRate: 90 },
  { subject: 'CS608L (Lab)', avg: 88.5, passRate: 98 },
];

export default function FacultyStudentPerformance() {
  const { students } = useFaculty();
  const attentionList = students.filter(s => s.cgpa < 7.2 || s.attendance < 75);

  return (
    <div className="fac-page">
      <div className="fac-welcome">
        <div>
          <span className="fac-eyebrow">ASSESSMENT &amp; RESULTS</span>
          <h1>Student Performance Analytics</h1>
          <p>Subject-wise averages, pass rates, and students requiring academic attention.</p>
        </div>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-12 col-lg-7">
          <div className="fac-card mb-0 h-100">
            <div className="fac-card-header">
              <span className="fac-card-title"><TrendingUp size={17} style={{ color: '#bd941d' }} /> Subject &amp; Section Performance</span>
            </div>
            <div className="fac-card-body" style={{ height: 300 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={subjectPerfData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#edf0f5" />
                  <XAxis dataKey="subject" tick={{ fontSize: 11 }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Bar dataKey="avg" name="Average Marks %" fill="#f5c842" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="passRate" name="Pass Rate %" fill="#10264b" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="col-12 col-lg-5">
          <div className="fac-card mb-0 h-100">
            <div className="fac-card-header">
              <span className="fac-card-title">Students Requiring Attention ({attentionList.length})</span>
            </div>
            <div className="table-responsive">
              <table className="fac-table">
                <thead><tr><th>Reg No</th><th>Name</th><th>CGPA</th><th>Att %</th></tr></thead>
                <tbody>
                  {attentionList.map(s => (
                    <tr key={s.id}>
                      <td style={{ fontWeight: 700 }}>{s.regNo}</td>
                      <td>{s.name}</td>
                      <td style={{ color: s.cgpa < 7 ? '#c14c4c' : '#263956', fontWeight: 700 }}>{s.cgpa}</td>
                      <td style={{ color: s.attendance < 75 ? '#c14c4c' : '#29935c', fontWeight: 700 }}>{s.attendance}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
