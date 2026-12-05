import { useState } from 'react';
import { FolderOpen, Plus, Trash2, Edit2, Info } from 'lucide-react';
import { useFaculty } from '../../data/useFaculty';

const emptyForm = {
  title: '',
  subjectCode: 'CS601',
  className: 'III Year CSE-A & B',
  category: 'Lecture Notes (PDF)',
  unit: 'Unit 4',
  description: '',
  fileName: '',
  visibility: 'Published',
};

export default function FacultyMaterials() {
  const { materials, subjects, addMaterial, updateMaterial, deleteMaterial } = useFaculty();
  const [filterSubj, setFilterSubj] = useState('ALL');
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const filtered = materials.filter(m => filterSubj === 'ALL' || m.subjectCode === filterSubj);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  const openEdit = (m) => {
    setEditingId(m.id);
    setForm({
      title: m.title,
      subjectCode: m.subjectCode,
      className: m.className,
      category: m.category,
      unit: m.unit || 'Unit 1',
      description: m.description,
      fileName: m.fileName,
      visibility: m.visibility,
    });
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    if (editingId) {
      updateMaterial(editingId, form);
    } else {
      addMaterial({ ...form, fileName: form.fileName || 'Uploaded_Material.pdf' });
    }
    setShowModal(false);
  };

  return (
    <div className="fac-page">
      <div className="fac-welcome">
        <div>
          <span className="fac-eyebrow">TEACHING &amp; CLASSES</span>
          <h1>Study Materials</h1>
          <p>Share lecture notes, PDFs, presentations, and reference links with your classes.</p>
        </div>
        <button type="button" className="fac-btn fac-btn-primary" onClick={openCreate}>
          <Plus size={16} /> Upload Material
        </button>
      </div>

      <div className="p-3 rounded-3 mb-3 d-flex align-items-center gap-2" style={{ background: '#fff8e7', border: '1px solid #f5c842', fontSize: '12.5px', color: '#9b761e' }}>
        <Info size={16} style={{ flexShrink: 0 }} />
        <span>Frontend Simulation: File uploads and edits update local portal state without backend file storage.</span>
      </div>

      <div className="fac-card">
        <div className="fac-card-header">
          <span className="fac-card-title"><FolderOpen size={17} style={{ color: '#bd941d' }} /> Uploaded Resources ({filtered.length})</span>
          <select className="form-select form-select-sm" style={{ width: 'auto' }} value={filterSubj} onChange={(e) => setFilterSubj(e.target.value)}>
            <option value="ALL">All Subjects</option>
            {subjects.map(s => <option key={s.id} value={s.code}>{s.code} — {s.name}</option>)}
          </select>
        </div>
        <div className="table-responsive">
          <table className="fac-table">
            <thead>
              <tr><th>Title &amp; Description</th><th>Subject · Unit</th><th>Class</th><th>Category</th><th>File / Link</th><th>Date</th><th>Visibility</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {filtered.map(m => (
                <tr key={m.id}>
                  <td>
                    <div style={{ fontWeight: 700, color: '#10264b' }}>{m.title}</div>
                    <div style={{ fontSize: '11.5px', color: '#8290a6' }}>{m.description}</div>
                  </td>
                  <td><span className="fac-badge fac-badge-gold">{m.subjectCode}</span> <span style={{ fontSize: '11.5px' }}>{m.unit}</span></td>
                  <td>{m.className}</td>
                  <td>{m.category}</td>
                  <td style={{ fontSize: '12px', color: '#3975c9' }}>{m.fileName}</td>
                  <td>{m.uploadDate}</td>
                  <td><span className={`fac-badge ${m.visibility === 'Published' ? 'fac-badge-green' : 'fac-badge-gray'}`}>{m.visibility}</span></td>
                  <td>
                    <div className="d-flex gap-1">
                      <button type="button" className="fac-btn fac-btn-outline fac-btn-sm" onClick={() => openEdit(m)} aria-label="Edit"><Edit2 size={13} /></button>
                      <button type="button" className="fac-btn fac-btn-danger fac-btn-sm" onClick={() => deleteMaterial(m.id)} aria-label="Delete"><Trash2 size={13} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="modal show d-block" style={{ background: 'rgba(16,38,75,0.45)', backdropFilter: 'blur(2px)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">{editingId ? 'Edit Study Material' : 'Upload Study Material (Simulated)'}</h5>
                <button type="button" className="btn-close" onClick={() => setShowModal(false)} />
              </div>
              <form onSubmit={handleSubmit}>
                <div className="modal-body d-flex flex-column gap-3">
                  <div>
                    <label className="form-label">Material Title *</label>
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
                      <label className="form-label">Category</label>
                      <select className="form-select" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                        <option>Lecture Notes (PDF)</option>
                        <option>Presentation (PPTX)</option>
                        <option>Notes</option>
                        <option>External Link</option>
                      </select>
                    </div>
                  </div>
                  <div className="row g-2">
                    <div className="col-6">
                      <label className="form-label">Target Class</label>
                      <input className="form-control" value={form.className} onChange={(e) => setForm({ ...form, className: e.target.value })} />
                    </div>
                    <div className="col-6">
                      <label className="form-label">Visibility</label>
                      <select className="form-select" value={form.visibility} onChange={(e) => setForm({ ...form, visibility: e.target.value })}>
                        <option value="Published">Published</option>
                        <option value="Draft">Draft</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="form-label">File Selection / Link</label>
                    <input
                      type="file"
                      className="form-control mb-2"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) setForm({ ...form, fileName: f.name });
                      }}
                    />
                    <input className="form-control" placeholder="Or enter link / filename" value={form.fileName} onChange={(e) => setForm({ ...form, fileName: e.target.value })} />
                  </div>
                  <div>
                    <label className="form-label">Description</label>
                    <textarea className="form-control" rows="2" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="fac-btn fac-btn-outline" onClick={() => setShowModal(false)}>Cancel</button>
                  <button type="submit" className="fac-btn fac-btn-primary">{editingId ? 'Save Changes' : 'Upload Material'}</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
