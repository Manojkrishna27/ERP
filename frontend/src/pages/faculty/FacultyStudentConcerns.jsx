import { useState } from 'react';
import { ShieldAlert, Plus } from 'lucide-react';
import { useFaculty } from '../../data/useFaculty';

export default function FacultyStudentConcerns() {
  const { students, studentConcerns, addStudentConcern } = useFaculty();
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({
    studentRegNo: students[0]?.regNo || '24CSE009',
    type: 'Attendance Concern',
    priority: 'High',
    description: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.description.trim()) return;
    const st = students.find(s => s.regNo === form.studentRegNo);
    addStudentConcern({ ...form, studentName: st?.name || form.studentRegNo });
    setModal(false);
    setForm(prev => ({ ...prev, description: '' }));
  };

  return (
    <div className="fac-page">
      <div className="fac-welcome">
        <div>
          <span className="fac-eyebrow">STUDENT SUPPORT</span>
          <h1>Student Concerns</h1>
          <p>Log and track academic, attendance, or assignment concerns for follow-up.</p>
        </div>
        <button type="button" className="fac-btn fac-btn-primary" onClick={() => setModal(true)}>
          <Plus size={16} /> Raise Concern
        </button>
      </div>

      <div className="fac-card">
        <div className="fac-card-header">
          <span className="fac-card-title"><ShieldAlert size={17} style={{ color: '#c14c4c' }} /> Logged Concerns ({studentConcerns.length})</span>
        </div>
        <div className="table-responsive">
          <table className="fac-table">
            <thead>
              <tr><th>Student</th><th>Concern Type</th><th>Priority</th><th>Date</th><th>Description</th><th>Status</th></tr>
            </thead>
            <tbody>
              {studentConcerns.map(c => (
                <tr key={c.id}>
                  <td><strong>{c.studentName}</strong><div style={{ fontSize: '11px', color: '#8290a6' }}>{c.studentRegNo}</div></td>
                  <td>{c.type}</td>
                  <td><span className={`fac-badge ${c.priority === 'High' ? 'fac-badge-red' : 'fac-badge-amber'}`}>{c.priority}</span></td>
                  <td>{c.date}</td>
                  <td style={{ maxWidth: 320 }}>{c.description}</td>
                  <td><span className="fac-badge fac-badge-navy">{c.status}</span></td>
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
                <h5 className="modal-title">Raise Student Concern</h5>
                <button type="button" className="btn-close" onClick={() => setModal(false)} />
              </div>
              <form onSubmit={handleSubmit}>
                <div className="modal-body d-flex flex-column gap-3">
                  <div>
                    <label className="form-label">Student</label>
                    <select className="form-select" value={form.studentRegNo} onChange={(e) => setForm({ ...form, studentRegNo: e.target.value })}>
                      {students.map(s => <option key={s.id} value={s.regNo}>{s.regNo} — {s.name}</option>)}
                    </select>
                  </div>
                  <div className="row g-2">
                    <div className="col-6">
                      <label className="form-label">Concern Type</label>
                      <select className="form-select" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                        <option>Attendance Concern</option>
                        <option>Academic Performance Concern</option>
                        <option>Assignment Concern</option>
                        <option>General Academic Support</option>
                      </select>
                    </div>
                    <div className="col-6">
                      <label className="form-label">Priority</label>
                      <select className="form-select" value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}>
                        <option>High</option>
                        <option>Medium</option>
                        <option>Low</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="form-label">Details *</label>
                    <textarea className="form-control" rows="3" required value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="fac-btn fac-btn-outline" onClick={() => setModal(false)}>Cancel</button>
                  <button type="submit" className="fac-btn fac-btn-primary">Submit Concern</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
