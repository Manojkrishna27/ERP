import { useState } from 'react';
import { Edit3, Plus } from 'lucide-react';
import { useFaculty } from '../../data/useFaculty';

export default function FacultyAttendanceCorrection() {
  const { attendanceCorrections, subjects, students, submitAttendanceCorrection } = useFaculty();
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({
    date: new Date().toISOString().split('T')[0],
    subjectCode: subjects[0]?.code || 'CS601',
    section: 'CSE-A',
    studentRegNo: students[0]?.regNo || '24CSE015',
    reason: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.reason.trim()) return;
    const st = students.find(s => s.regNo === form.studentRegNo);
    submitAttendanceCorrection({ ...form, studentName: st?.name || form.studentRegNo });
    setModal(false);
    setForm(prev => ({ ...prev, reason: '' }));
  };

  return (
    <div className="fac-page">
      <div className="fac-welcome">
        <div>
          <span className="fac-eyebrow">REQUESTS &amp; ADMINISTRATION</span>
          <h1>Attendance Correction Requests</h1>
          <p>Submit attendance correction requests for HOD review and approval.</p>
        </div>
        <button type="button" className="fac-btn fac-btn-primary" onClick={() => setModal(true)}>
          <Plus size={16} /> New Correction Request
        </button>
      </div>

      <div className="fac-card">
        <div className="fac-card-header">
          <span className="fac-card-title"><Edit3 size={17} style={{ color: '#bd941d' }} /> Correction Requests ({attendanceCorrections.length})</span>
        </div>
        <div className="table-responsive">
          <table className="fac-table">
            <thead><tr><th>Date</th><th>Subject · Section</th><th>Student</th><th>Reason</th><th>Status</th><th>Remarks</th></tr></thead>
            <tbody>
              {attendanceCorrections.map(c => (
                <tr key={c.id}>
                  <td>{c.date}</td>
                  <td><span className="fac-badge fac-badge-gold">{c.subjectCode}</span> {c.section}</td>
                  <td><strong>{c.studentName}</strong> ({c.studentRegNo})</td>
                  <td style={{ maxWidth: 260 }}>{c.reason}</td>
                  <td><span className={`fac-badge ${c.status === 'Approved' ? 'fac-badge-green' : 'fac-badge-amber'}`}>{c.status}</span></td>
                  <td style={{ fontSize: '12px', color: '#53627b' }}>{c.hodRemark || 'Awaiting HOD review'}</td>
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
                <h5 className="modal-title">Request Attendance Correction</h5>
                <button type="button" className="btn-close" onClick={() => setModal(false)} />
              </div>
              <form onSubmit={handleSubmit}>
                <div className="modal-body d-flex flex-column gap-3">
                  <div className="row g-2">
                    <div className="col-6">
                      <label className="form-label">Attendance Date</label>
                      <input type="date" className="form-control" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
                    </div>
                    <div className="col-6">
                      <label className="form-label">Subject</label>
                      <select className="form-select" value={form.subjectCode} onChange={(e) => setForm({ ...form, subjectCode: e.target.value })}>
                        {subjects.map(s => <option key={s.id} value={s.code}>{s.code}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="row g-2">
                    <div className="col-6">
                      <label className="form-label">Section</label>
                      <select className="form-select" value={form.section} onChange={(e) => setForm({ ...form, section: e.target.value })}>
                        <option>CSE-A</option>
                        <option>CSE-B</option>
                      </select>
                    </div>
                    <div className="col-6">
                      <label className="form-label">Student</label>
                      <select className="form-select" value={form.studentRegNo} onChange={(e) => setForm({ ...form, studentRegNo: e.target.value })}>
                        {students.map(s => <option key={s.id} value={s.regNo}>{s.regNo} — {s.name}</option>)}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="form-label">Correction Reason *</label>
                    <textarea className="form-control" rows="3" required value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} />
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="fac-btn fac-btn-outline" onClick={() => setModal(false)}>Cancel</button>
                  <button type="submit" className="fac-btn fac-btn-primary">Submit Request</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
