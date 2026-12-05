import { useState } from 'react';
import { HeartHandshake, Plus, Lock } from 'lucide-react';
import { useFaculty } from '../../data/useFaculty';

export default function FacultyMentoring() {
  const { students, mentoringRecords, addMentoringRecord } = useFaculty();
  const advisees = students.filter(s => s.isAdvisee);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({
    studentRegNo: advisees[0]?.regNo || '24CSE009',
    date: new Date().toISOString().split('T')[0],
    category: 'Academic',
    notes: '',
    followUpAction: '',
    followUpDate: '',
    status: 'In Progress',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.notes.trim()) return;
    const st = advisees.find(a => a.regNo === form.studentRegNo);
    addMentoringRecord({ ...form, studentName: st?.name || form.studentRegNo });
    setModal(false);
    setForm(prev => ({ ...prev, notes: '', followUpAction: '' }));
  };

  return (
    <div className="fac-page">
      <div className="fac-welcome">
        <div>
          <span className="fac-eyebrow">STUDENT SUPPORT</span>
          <h1>Mentoring Records</h1>
          <p>Confidential faculty mentoring notes, discussion dates, and follow-up actions.</p>
        </div>
        <button type="button" className="fac-btn fac-btn-primary" onClick={() => setModal(true)}>
          <Plus size={16} /> Add Mentoring Note
        </button>
      </div>

      <div className="p-3 rounded-3 mb-3 d-flex align-items-center gap-2" style={{ background: '#fff8e7', border: '1px solid #f5c842', fontSize: '12.5px', color: '#9b761e' }}>
        <Lock size={15} style={{ flexShrink: 0 }} />
        <span>Privacy Notice: Mentoring notes are restricted to the assigned faculty mentor, HOD, and authorized student-support staff.</span>
      </div>

      <div className="fac-card">
        <div className="fac-card-header">
          <span className="fac-card-title"><HeartHandshake size={17} style={{ color: '#bd941d' }} /> Mentoring History ({mentoringRecords.length})</span>
        </div>
        <div className="fac-card-body d-flex flex-column gap-3">
          {mentoringRecords.map(rec => (
            <div key={rec.id} className="p-3 rounded-3" style={{ background: '#f9fafc', border: '1px solid #e9edf4' }}>
              <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-2">
                <div>
                  <strong style={{ color: '#10264b' }}>{rec.studentName}</strong> ({rec.studentRegNo})
                  <span className="fac-badge fac-badge-gold ms-2">{rec.category}</span>
                </div>
                <span className={`fac-badge ${rec.status === 'Completed' ? 'fac-badge-green' : rec.status === 'Follow-up Needed' ? 'fac-badge-red' : 'fac-badge-amber'}`}>
                  {rec.status}
                </span>
              </div>
              <p style={{ fontSize: '12.5px', color: '#263956', margin: '0 0 6px' }}>{rec.notes}</p>
              <div style={{ fontSize: '11.5px', color: '#8290a6' }}>
                Session Date: <strong>{rec.date}</strong> · Follow-up: <strong>{rec.followUpAction || 'None'}</strong> ({rec.followUpDate || 'TBD'})
              </div>
            </div>
          ))}
        </div>
      </div>

      {modal && (
        <div className="modal show d-block" style={{ background: 'rgba(16,38,75,0.45)', backdropFilter: 'blur(2px)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Record Mentoring Session</h5>
                <button type="button" className="btn-close" onClick={() => setModal(false)} />
              </div>
              <form onSubmit={handleSubmit}>
                <div className="modal-body d-flex flex-column gap-3">
                  <div>
                    <label className="form-label">Advisee</label>
                    <select className="form-select" value={form.studentRegNo} onChange={(e) => setForm({ ...form, studentRegNo: e.target.value })}>
                      {advisees.map(a => <option key={a.id} value={a.regNo}>{a.regNo} — {a.name}</option>)}
                    </select>
                  </div>
                  <div className="row g-2">
                    <div className="col-6">
                      <label className="form-label">Discussion Date</label>
                      <input type="date" className="form-control" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
                    </div>
                    <div className="col-6">
                      <label className="form-label">Category</label>
                      <select className="form-select" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                        <option>Academic</option>
                        <option>Attendance</option>
                        <option>Career &amp; Research</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="form-label">Mentoring Notes *</label>
                    <textarea className="form-control" rows="3" required value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
                  </div>
                  <div className="row g-2">
                    <div className="col-6">
                      <label className="form-label">Follow-up Action</label>
                      <input className="form-control" value={form.followUpAction} onChange={(e) => setForm({ ...form, followUpAction: e.target.value })} />
                    </div>
                    <div className="col-6">
                      <label className="form-label">Follow-up Date</label>
                      <input type="date" className="form-control" value={form.followUpDate} onChange={(e) => setForm({ ...form, followUpDate: e.target.value })} />
                    </div>
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="fac-btn fac-btn-outline" onClick={() => setModal(false)}>Cancel</button>
                  <button type="submit" className="fac-btn fac-btn-primary">Save Record</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
