import { useState } from 'react';
import { Package, Plus } from 'lucide-react';
import { useFaculty } from '../../data/useFaculty';

export default function FacultyResourceRequests() {
  const { resourceRequests, addResourceRequest } = useFaculty();
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ resourceType: 'Laboratory', resourceName: '', date: '', slot: '', purpose: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.resourceName.trim() || !form.date) return;
    addResourceRequest(form);
    setModal(false);
    setForm({ resourceType: 'Laboratory', resourceName: '', date: '', slot: '', purpose: '' });
  };

  return (
    <div className="fac-page">
      <div className="fac-welcome">
        <div>
          <span className="fac-eyebrow">REQUESTS &amp; ADMINISTRATION</span>
          <h1>Resource Requests</h1>
          <p>Request classrooms, laboratories, projectors, and academic equipment.</p>
        </div>
        <button type="button" className="fac-btn fac-btn-primary" onClick={() => setModal(true)}>
          <Plus size={16} /> Request Resource
        </button>
      </div>

      <div className="fac-card">
        <div className="fac-card-header">
          <span className="fac-card-title"><Package size={17} style={{ color: '#bd941d' }} /> Resource Booking Log ({resourceRequests.length})</span>
        </div>
        <div className="table-responsive">
          <table className="fac-table">
            <thead><tr><th>Type</th><th>Resource</th><th>Date &amp; Slot</th><th>Purpose</th><th>Status</th></tr></thead>
            <tbody>
              {resourceRequests.map(r => (
                <tr key={r.id}>
                  <td><span className="fac-badge fac-badge-navy">{r.resourceType}</span></td>
                  <td style={{ fontWeight: 600 }}>{r.resourceName}</td>
                  <td>{r.date} · {r.slot}</td>
                  <td>{r.purpose}</td>
                  <td><span className={`fac-badge ${r.status === 'Approved' ? 'fac-badge-green' : 'fac-badge-amber'}`}>{r.status}</span></td>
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
                <h5 className="modal-title">Request Department Resource</h5>
                <button type="button" className="btn-close" onClick={() => setModal(false)} />
              </div>
              <form onSubmit={handleSubmit}>
                <div className="modal-body d-flex flex-column gap-3">
                  <div className="row g-2">
                    <div className="col-5">
                      <label className="form-label">Resource Type</label>
                      <select className="form-select" value={form.resourceType} onChange={(e) => setForm({ ...form, resourceType: e.target.value })}>
                        <option>Classroom</option>
                        <option>Laboratory</option>
                        <option>Projector</option>
                        <option>Teaching Equipment</option>
                      </select>
                    </div>
                    <div className="col-7">
                      <label className="form-label">Resource Name *</label>
                      <input className="form-control" required placeholder="e.g. Cloud Lab 2" value={form.resourceName} onChange={(e) => setForm({ ...form, resourceName: e.target.value })} />
                    </div>
                  </div>
                  <div className="row g-2">
                    <div className="col-6">
                      <label className="form-label">Required Date *</label>
                      <input type="date" className="form-control" required value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
                    </div>
                    <div className="col-6">
                      <label className="form-label">Time Slot</label>
                      <input className="form-control" placeholder="e.g. 02:00 PM - 04:00 PM" value={form.slot} onChange={(e) => setForm({ ...form, slot: e.target.value })} />
                    </div>
                  </div>
                  <div>
                    <label className="form-label">Purpose *</label>
                    <textarea className="form-control" rows="2" required value={form.purpose} onChange={(e) => setForm({ ...form, purpose: e.target.value })} />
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
