import { BookMarked, Send } from 'lucide-react';
import { useFaculty } from '../../data/useFaculty';

export default function FacultyCoursePlans() {
  const { coursePlans, submitCoursePlan } = useFaculty();

  return (
    <div className="fac-page">
      <div className="fac-welcome">
        <div>
          <span className="fac-eyebrow">REQUESTS &amp; ADMINISTRATION</span>
          <h1>Course Plans &amp; Syllabus Submissions</h1>
          <p>Track syllabus coverage, completed hours, and submit course plans to HOD.</p>
        </div>
      </div>

      <div className="fac-card">
        <div className="fac-card-header">
          <span className="fac-card-title"><BookMarked size={17} style={{ color: '#bd941d' }} /> Course Plans ({coursePlans.length})</span>
        </div>
        <div className="table-responsive">
          <table className="fac-table">
            <thead><tr><th>Subject</th><th>Section</th><th>Hours (Done/Total)</th><th>Coverage</th><th>Remarks</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              {coursePlans.map(cp => (
                <tr key={cp.id}>
                  <td><strong>{cp.subjectCode}</strong> — {cp.subjectName}</td>
                  <td>{cp.section}</td>
                  <td>{cp.completedHours} / {cp.totalHours} hrs</td>
                  <td style={{ fontWeight: 700, color: '#10264b' }}>{cp.coverage}%</td>
                  <td style={{ fontSize: '12px', color: '#53627b' }}>{cp.remarks}</td>
                  <td>
                    <span className={`fac-badge ${cp.status === 'Approved by HOD' ? 'fac-badge-green' : cp.status === 'Submitted to HOD' ? 'fac-badge-navy' : 'fac-badge-amber'}`}>
                      {cp.status}
                    </span>
                  </td>
                  <td>
                    {cp.status === 'Draft' ? (
                      <button type="button" className="fac-btn fac-btn-primary fac-btn-sm" onClick={() => submitCoursePlan(cp.id)}>
                        <Send size={12} /> Submit to HOD
                      </button>
                    ) : (
                      <span style={{ fontSize: '11.5px', color: '#8290a6' }}>Updated {cp.lastUpdated}</span>
                    )}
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
