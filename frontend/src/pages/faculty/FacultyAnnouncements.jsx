import { useState } from 'react';
import { Megaphone, Plus, Trash2, Edit2 } from 'lucide-react';
import { useFaculty } from '../../data/useFaculty';

const emptyAnn = {
  title: '',
  subjectCode: 'CS601',
  targetClass: 'III Year',
  targetSection: 'CSE-A',
  category: 'Academic',
  priority: 'Important',
  publishDate: new Date().toISOString().split('T')[0],
  status: 'Published',
  description: '',
};

export default function FacultyAnnouncements() {
  const { announcements, subjects, addAnnouncement, updateAnnouncement, deleteAnnouncement } = useFaculty();
  const [tab, setTab] = useState('Published');
  const [modal, setModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyAnn);

  const list = announcements.filter(a => a.status === tab);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyAnn);
    setModal(true);
  };

  const openEdit = (a) => {
    setEditingId(a.id);
    setForm(a);
    setModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    if (editingId) updateAnnouncement(editingId, form);
    else addAnnouncement(form);
    setModal(false);
  };

  return (
    <div className="fac-page">
      <div className="fac-welcome">
        <div>
          <span className="fac-eyebrow">TEACHING &amp; CLASSES</span>
          <h1>Class Announcements</h1>
          <p>Publish and manage subject-wise announcements for your assigned sections.</p>
        </div>
        <button type="button" className="fac-btn fac-btn-primary" onClick={openCreate}>
          <Plus size={16} /> Create Announcement
        </button>
      </div>

      <div className="fac-tabs mb-3" style={{ width: 'fit-content' }}>
        {['Published', 'Draft'].map(t => (
          <button key={t} type="button" className={`fac-tab-btn ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
            {t} ({announcements.filter(a => a.status === t).length})
          </button>
        ))}
      </div>

      <div className="fac-card">
        <div className="fac-card-header">
          <span className="fac-card-title"><Megaphone size={17} style={{ color: '#bd941d' }} /> {tab} Announcements</span>
        </div>
        <div className="fac-card-body d-flex flex-column gap-3">
          {list.length === 0 ? (
            <div className="text-center py-4 text-muted">No {tab.toLowerCase()} announcements found.</div>
          ) : (
            list.map(a => (
              <div key={a.id} className="p-3 rounded-3" style={{ background: '#f9fafc', border: '1px solid #e9edf4' }}>
                <div className="d-flex justify-content-between align-items-start flex-wrap gap-2 mb-2">
                  <div className="d-flex flex-wrap gap-2">
                    <span className="fac-badge fac-badge-gold">{a.subjectCode}</span>
                    <span className="fac-badge fac-badge-navy">{a.targetClass} · {a.targetSection}</span>
                    <span className="fac-badge fac-badge-gray">{a.category}</span>
                    <span className={`fac-badge ${a.priority === 'Urgent' ? 'fac-badge-red' : a.priority === 'Important' ? 'fac-badge-amber' : 'fac-badge-green'}`}>{a.priority}</span>
                  </div>
                  <div className="d-flex align-items-center gap-2">
                    <span style={{ fontSize: '11.5px', color: '#8290a6' }}>{a.publishDate}</span>
                    <button type="button" className="fac-btn fac-btn-outline fac-btn-sm" onClick={() => openEdit(a)}><Edit2 size={12} /></button>
                    <button type="button" className="fac-btn fac-btn-danger fac-btn-sm" onClick={() => deleteAnnouncement(a.id)}><Trash2 size={12} /></button>
                  </div>
                </div>
                <div style={{ fontWeight: 700, fontSize: '14px', color: '#10264b', marginBottom: 4 }}>{a.title}</div>
                <p style={{ fontSize: '12.5px', color: '#53627b', margin: 0 }}>{a.description}</p>
              </div>
            ))
          )}
        </div>
      </div>

      {modal && (
        <div className="modal show d-block" style={{ background: 'rgba(16,38,75,0.45)', backdropFilter: 'blur(2px)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">{editingId ? 'Edit Announcement' : 'New Announcement'}</h5>
                <button type="button" className="btn-close" onClick={() => setModal(false)} />
              </div>
              <form onSubmit={handleSubmit}>
                <div className="modal-body d-flex flex-column gap-3">
                  <div>
                    <label className="form-label">Title *</label>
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
                      <select className="form-select" value={form.targetSection} onChange={(e) => setForm({ ...form, targetSection: e.target.value })}>
                        <option>CSE-A</option>
                        <option>CSE-B</option>
                        <option>CSE-A &amp; CSE-B</option>
                      </select>
                    </div>
                  </div>
                  <div className="row g-2">
                    <div className="col-4">
                      <label className="form-label">Category</label>
                      <select className="form-select" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                        <option>Academic</option>
                        <option>Examination</option>
                        <option>Assignment</option>
                        <option>General</option>
                        <option>Urgent</option>
                      </select>
                    </div>
                    <div className="col-4">
                      <label className="form-label">Priority</label>
                      <select className="form-select" value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}>
                        <option>General</option>
                        <option>Important</option>
                        <option>Urgent</option>
                      </select>
                    </div>
                    <div className="col-4">
                      <label className="form-label">Status</label>
                      <select className="form-select" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                        <option>Published</option>
                        <option>Draft</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="form-label">Publication Date</label>
                    <input type="date" className="form-control" value={form.publishDate} onChange={(e) => setForm({ ...form, publishDate: e.target.value })} />
                  </div>
                  <div>
                    <label className="form-label">Description *</label>
                    <textarea className="form-control" rows="3" required value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="fac-btn fac-btn-outline" onClick={() => setModal(false)}>Cancel</button>
                  <button type="submit" className="fac-btn fac-btn-primary">Save Announcement</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
