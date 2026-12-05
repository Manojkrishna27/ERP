import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ClipboardList, Plus } from 'lucide-react';
import { useFaculty } from '../../data/useFaculty';

const emptyAsm = {
  title: '',
  subjectCode: 'CS601',
  className: 'III Year',
  section: 'CSE-A',
  type: 'Internal Assessment',
  maxMarks: 50,
  examDate: '',
  deadline: '',
};

export default function FacultyAssessments({ mode = 'internal' }) {
  const { assessments, subjects, addAssessment } = useFaculty();
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({
    ...emptyAsm,
    type: mode === 'quizzes' ? 'Quiz' : 'Internal Assessment',
    maxMarks: mode === 'quizzes' ? 20 : 50,
  });

  const filtered = assessments.filter(a =>
    mode === 'quizzes'
      ? a.type === 'Quiz' || a.type === 'Class Test'
      : a.type !== 'Quiz' && a.type !== 'Class Test'
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.examDate) return;
    addAssessment({ ...form, maxMarks: Number(form.maxMarks) });
    setModal(false);
  };

  return (
    <div className="fac-page">
      <div className="fac-welcome">
        <div>
          <span className="fac-eyebrow">ASSESSMENT &amp; RESULTS</span>
          <h1>{mode === 'quizzes' ? 'Quizzes & Class Tests' : 'Internal Assessments'}</h1>
          <p>Create, schedule, and track assessment readiness and marks submission status.</p>
        </div>
        <button type="button" className="fac-btn fac-btn-primary" onClick={() => setModal(true)}>
          <Plus size={16} /> Create {mode === 'quizzes' ? 'Quiz / Test' : 'Assessment'}
        </button>
      </div>

      <div className="fac-card">
        <div className="fac-card-header">
          <span className="fac-card-title"><ClipboardList size={17} style={{ color: '#bd941d' }} /> Configured Assessments ({filtered.length})</span>
          <Link to="/faculty/assessments/marks" className="fac-btn fac-btn-outline fac-btn-sm">
            Enter Marks →
          </Link>
        </div>
        <div className="table-responsive">
          <table className="fac-table">
            <thead>
              <tr><th>Title</th><th>Subject · Section</th><th>Type</th><th>Max Marks</th><th>Exam Date</th><th>Deadline</th><th>Marks Status</th></tr>
            </thead>
            <tbody>
              {filtered.map(a => (
                <tr key={a.id}>
                  <td style={{ fontWeight: 700, color: '#10264b' }}>{a.title}</td>
                  <td><span className="fac-badge fac-badge-gold">{a.subjectCode}</span> {a.className} ({a.section})</td>
                  <td>{a.type}</td>
                  <td>{a.maxMarks}</td>
                  <td>{a.examDate}</td>
                  <td>{a.deadline || '-'}</td>
                  <td>
                    <span className={`fac-badge ${a.marksStatus === 'Approved by HOD' ? 'fac-badge-green' : a.marksStatus === 'Submitted to HOD' ? 'fac-badge-navy' : 'fac-badge-amber'}`}>
                      {a.marksStatus}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {modal && (
        <div className="modal show d-block" style={{ background: 'rgba(16,38,75,0.45)', backdropFilter: 'blur(2px)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Create Assessment</h5>
                <button type="button" className="btn-close" onClick={() => setModal(false)} />
              </div>
              <form onSubmit={handleSubmit}>
                <div className="modal-body d-flex flex-column gap-3">
                  <div>
                    <label className="form-label">Assessment Title *</label>
                    <input className="form-control" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
                  </div>
                  <div className="row g-2">
                    <div className="col-6">
                      <label className="form-label">Subject</label>
                      <select className="form-select" value={form.subjectCode} onChange={(e) => setForm({ ...form, subjectCode: e.target.value })}>
                        {subjects.map(s => <option key={s.id} value={s.code}>{s.code}</option>)}
                      </select>
                    </div>
                    <div className="col-6">
                      <label className="form-label">Section</label>
                      <select className="form-select" value={form.section} onChange={(e) => setForm({ ...form, section: e.target.value })}>
                        <option>CSE-A</option>
                        <option>CSE-B</option>
                      </select>
                    </div>
                  </div>
                  <div className="row g-2">
                    <div className="col-6">
                      <label className="form-label">Type</label>
                      <select className="form-select" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                        <option>Internal Assessment</option>
                        <option>Class Test</option>
                        <option>Quiz</option>
                        <option>Assignment</option>
                        <option>Practical</option>
                        <option>Model Examination</option>
                      </select>
                    </div>
                    <div className="col-6">
                      <label className="form-label">Max Marks</label>
                      <input type="number" min="5" max="100" className="form-control" value={form.maxMarks} onChange={(e) => setForm({ ...form, maxMarks: e.target.value })} />
                    </div>
                  </div>
                  <div className="row g-2">
                    <div className="col-6">
                      <label className="form-label">Exam Date *</label>
                      <input type="date" className="form-control" required value={form.examDate} onChange={(e) => setForm({ ...form, examDate: e.target.value })} />
                    </div>
                    <div className="col-6">
                      <label className="form-label">Marks Deadline</label>
                      <input type="date" className="form-control" value={form.deadline} onChange={(e) => setForm({ ...form, deadline: e.target.value })} />
                    </div>
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="fac-btn fac-btn-outline" onClick={() => setModal(false)}>Cancel</button>
                  <button type="submit" className="fac-btn fac-btn-primary">Create</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
