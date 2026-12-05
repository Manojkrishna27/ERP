import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FileText, Plus, Edit2 } from 'lucide-react';
import { useFaculty } from '../../data/useFaculty';

const emptyAsg = {
  title: '',
  subjectCode: 'CS601',
  className: 'III Year',
  section: 'CSE-A',
  assignedDate: new Date().toISOString().split('T')[0],
  dueDate: '',
  maxMarks: 20,
  status: 'Active',
  description: '',
};

export default function FacultyAssignments() {
  const { assignments, subjects, addAssignment, updateAssignment } = useFaculty();
  const [tab, setTab] = useState('All');
  const [modal, setModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyAsg);

  const tabs = ['All', 'Active', 'Upcoming', 'Completed', 'Overdue'];
  const list = assignments.filter(a => tab === 'All' || a.status === tab);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyAsg);
    setModal(true);
  };

  const openEdit = (a) => {
    setEditingId(a.id);
    setForm(a);
    setModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.dueDate) return;
    if (editingId) updateAssignment(editingId, { ...form, maxMarks: Number(form.maxMarks) });
    else addAssignment({ ...form, maxMarks: Number(form.maxMarks) });
    setModal(false);
  };

  const statusTone = (st) => {
    if (st === 'Active') return 'fac-badge-gold';
    if (st === 'Completed') return 'fac-badge-green';
    if (st === 'Overdue') return 'fac-badge-red';
    return 'fac-badge-navy';
  };

  return (
    <div className="fac-page">
      <div className="fac-welcome">
        <div>
          <span className="fac-eyebrow">TEACHING &amp; CLASSES</span>
          <h1>Assignments</h1>
          <p>Create, schedule, and track student assignment submissions across sections.</p>
        </div>
        <button type="button" className="fac-btn fac-btn-primary" onClick={openCreate}>
          <Plus size={16} /> Create Assignment
        </button>
      </div>

      <div className="fac-tabs mb-3" style={{ width: 'fit-content' }}>
        {tabs.map(t => (
          <button key={t} type="button" className={`fac-tab-btn ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
            {t}
          </button>
        ))}
      </div>

      <div className="fac-card">
        <div className="fac-card-header">
          <span className="fac-card-title"><FileText size={17} style={{ color: '#bd941d' }} /> {tab} Assignments ({list.length})</span>
          <Link to="/faculty/assessments/evaluation" className="fac-btn fac-btn-outline fac-btn-sm">
            Evaluate Submissions →
          </Link>
        </div>
        <div className="table-responsive">
          <table className="fac-table">
            <thead>
              <tr><th>Title</th><th>Subject · Class</th><th>Assigned</th><th>Due Date</th><th>Max Marks</th><th>Submissions</th><th>Evaluated</th><th>Status</th><th></th></tr>
            </thead>
            <tbody>
              {list.map(a => (
                <tr key={a.id}>
                  <td>
                    <div style={{ fontWeight: 700, color: '#10264b' }}>{a.title}</div>
                    <div style={{ fontSize: '11.5px', color: '#8290a6' }}>{a.description}</div>
                  </td>
                  <td><span className="fac-badge fac-badge-gold">{a.subjectCode}</span> {a.className} ({a.section})</td>
                  <td>{a.assignedDate}</td>
                  <td style={{ fontWeight: 600 }}>{a.dueDate}</td>
                  <td>{a.maxMarks}</td>
                  <td>{a.submittedCount}/{a.totalStudents}</td>
                  <td>{a.evaluatedCount}/{a.submittedCount}</td>
                  <td><span className={`fac-badge ${statusTone(a.status)}`}>{a.status}</span></td>
                  <td>
                    <button type="button" className="fac-btn fac-btn-outline fac-btn-sm" onClick={() => openEdit(a)}>
                      <Edit2 size={12} /> Edit
                    </button>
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
                <h5 className="modal-title">{editingId ? 'Edit Assignment' : 'Create Assignment'}</h5>
                <button type="button" className="btn-close" onClick={() => setModal(false)} />
              </div>
              <form onSubmit={handleSubmit}>
                <div className="modal-body d-flex flex-column gap-3">
                  <div>
                    <label className="form-label">Assignment Title *</label>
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
                    <div className="col-4">
                      <label className="form-label">Due Date *</label>
                      <input type="date" className="form-control" required value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} />
                    </div>
                    <div className="col-4">
                      <label className="form-label">Max Marks</label>
                      <input type="number" min="5" max="100" className="form-control" value={form.maxMarks} onChange={(e) => setForm({ ...form, maxMarks: e.target.value })} />
                    </div>
                    <div className="col-4">
                      <label className="form-label">Status</label>
                      <select className="form-select" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                        <option>Active</option>
                        <option>Upcoming</option>
                        <option>Completed</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="form-label">Description &amp; Instructions</label>
                    <textarea className="form-control" rows="3" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="fac-btn fac-btn-outline" onClick={() => setModal(false)}>Cancel</button>
                  <button type="submit" className="fac-btn fac-btn-primary">Save Assignment</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
