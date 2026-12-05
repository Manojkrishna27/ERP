import { useState } from 'react';
import { Award, Download } from 'lucide-react';
import { useFaculty } from '../../data/useFaculty';

export default function FacultyAssignmentEvaluation() {
  const { submissions, evaluateSubmission, notifyToast } = useFaculty();
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [grading, setGrading] = useState(null);
  const [marks, setMarks] = useState('');
  const [feedback, setFeedback] = useState('');

  const filtered = submissions.filter(s => filterStatus === 'ALL' || s.status === filterStatus);

  const openGrade = (sub) => {
    setGrading(sub);
    setMarks(sub.marks ?? '');
    setFeedback(sub.feedback || '');
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (marks === '' || Number(marks) < 0 || Number(marks) > grading.maxMarks) {
      notifyToast(`Enter valid marks between 0 and ${grading.maxMarks}.`, 'warning');
      return;
    }
    evaluateSubmission(grading.id, marks, feedback);
    setGrading(null);
  };

  return (
    <div className="fac-page">
      <div className="fac-welcome">
        <div>
          <span className="fac-eyebrow">ASSESSMENT &amp; RESULTS</span>
          <h1>Assignment Evaluation</h1>
          <p>Review student assignment submissions, check late flags, and record marks &amp; feedback.</p>
        </div>

        <select className="form-select" style={{ width: 'auto' }} value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
          <option value="ALL">All Submissions</option>
          <option value="Pending">Pending Evaluation</option>
          <option value="Evaluated">Evaluated</option>
        </select>
      </div>

      <div className="fac-card">
        <div className="fac-card-header">
          <span className="fac-card-title"><Award size={17} style={{ color: '#bd941d' }} /> Submissions ({filtered.length})</span>
        </div>
        <div className="table-responsive">
          <table className="fac-table">
            <thead>
              <tr><th>Student</th><th>Assignment</th><th>Submitted</th><th>File</th><th>Status</th><th>Marks</th><th>Action</th></tr>
            </thead>
            <tbody>
              {filtered.map(s => (
                <tr key={s.id}>
                  <td>
                    <div style={{ fontWeight: 700, color: '#10264b' }}>{s.studentName}</div>
                    <div style={{ fontSize: '11px', color: '#8290a6' }}>{s.regNo}</div>
                  </td>
                  <td>{s.assignmentTitle}</td>
                  <td>
                    {s.submittedDate}
                    {s.late && <span className="fac-badge fac-badge-red ms-2">Late</span>}
                  </td>
                  <td>
                    <button
                      type="button"
                      className="btn btn-sm btn-link p-0 text-decoration-none d-inline-flex align-items-center gap-1"
                      style={{ fontSize: '12px' }}
                      onClick={() => notifyToast(`Simulated download: ${s.fileName}`, 'info')}
                    >
                      <Download size={13} /> {s.fileName}
                    </button>
                  </td>
                  <td><span className={`fac-badge ${s.status === 'Evaluated' ? 'fac-badge-green' : 'fac-badge-amber'}`}>{s.status}</span></td>
                  <td style={{ fontWeight: 700 }}>{s.marks !== '' ? `${s.marks}/${s.maxMarks}` : '-'}</td>
                  <td>
                    <button type="button" className="fac-btn fac-btn-primary fac-btn-sm" onClick={() => openGrade(s)}>
                      {s.status === 'Evaluated' ? 'Update Grade' : 'Evaluate'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {grading && (
        <div className="modal show d-block" style={{ background: 'rgba(16,38,75,0.45)', backdropFilter: 'blur(2px)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Evaluate — {grading.studentName}</h5>
                <button type="button" className="btn-close" onClick={() => setGrading(null)} />
              </div>
              <form onSubmit={handleSave}>
                <div className="modal-body d-flex flex-column gap-3">
                  <div style={{ fontSize: '12.5px', color: '#53627b' }}>
                    Assignment: <strong>{grading.assignmentTitle}</strong> ({grading.fileName})
                  </div>
                  <div>
                    <label className="form-label">Marks (Max {grading.maxMarks}) *</label>
                    <input type="number" min={0} max={grading.maxMarks} className="form-control" required value={marks} onChange={(e) => setMarks(e.target.value)} />
                  </div>
                  <div>
                    <label className="form-label">Faculty Feedback</label>
                    <textarea className="form-control" rows="3" value={feedback} onChange={(e) => setFeedback(e.target.value)} placeholder="Provide constructive evaluation comments..." />
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="fac-btn fac-btn-outline" onClick={() => setGrading(null)}>Cancel</button>
                  <button type="submit" className="fac-btn fac-btn-primary">Save Evaluation</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
