import { useState } from 'react';
import { Briefcase, Plus } from 'lucide-react';
import { useFaculty } from '../../data/useFaculty';

export default function FacultyOnDutyRequests() {
  const { onDutyRequests, addOnDutyRequest } = useFaculty();
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ eventName: '', venue: '', date: '', duration: '1 Day', purpose: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.eventName.trim() || !form.date) return;
    addOnDutyRequest(form);
    setModal(false);
    setForm({ eventName: '', venue: '', date: '', duration: '1 Day', purpose: '' });
  };

  return (
    <div className="fac-page">
      <div className="fac-welcome">
        <div>
          <span className="fac-eyebrow">REQUESTS &amp; ADMINISTRATION</span>
          <h1>On-Duty Requests</h1>
          <p>Submit official academic, research, or conference on-duty requests.</p>
        </div>
        <button type="button" className="fac-btn fac-btn-primary" onClick={() => setModal(true)}>
          <Plus size={16} /> Apply On-Duty
        </button>
      </div>

      <div className="fac-card">
        <div className="fac-card-header">
          <span className="fac-card-title"><Briefcase size={17} style={{ color: '#bd941d' }} /> On-Duty History ({onDutyRequests.length})</span>
        </div>
        <div className="table-responsive">
          <table className="fac-table">
            <thead><tr><th>Event</th><th>Venue</th><th>Date</th><th>Duration</th><th>Purpose</th><th>Status</th></tr></thead>
            <tbody>
              {onDutyRequests.map(o => (
                <tr key={o.id}>
                  <td style={{ fontWeight: 700 }}>{o.eventName}</td>
                  <td>{o.venue}</td>
                  <td>{o.date}</td>
                  <td>{o.duration}</td>
                  <td style={{ maxWidth: 260 }}>{o.purpose}</td>
                  <td><span className={`fac-badge ${o.status === 'Approved' ? 'fac-badge-green' : 'fac-badge-amber'}`}>{o.status}</span></td>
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
                <h5 className="modal-title">Apply for On-Duty</h5>
                <button type="button" className="btn-close" onClick={() => setModal(false)} />
              </div>
              <form onSubmit={handleSubmit}>
                <div className="modal-body d-flex flex-column gap-3">
                  <div>
                    <label className="form-label">Event / Conference Name *</label>
                    <input className="form-control" required value={form.eventName} onChange={(e) => setForm({ ...form, eventName: e.target.value })} />
                  </div>
                  <div className="row g-2">
                    <div className="col-6">
                      <label className="form-label">Venue *</label>
                      <input className="form-control" required value={form.venue} onChange={(e) => setForm({ ...form, venue: e.target.value })} />
                    </div>
                    <div className="col-3">
                      <label className="form-label">Date *</label>
                      <input type="date" className="form-control" required value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
                    </div>
                    <div className="col-3">
                      <label className="form-label">Duration</label>
                      <input className="form-control" value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} />
                    </div>
                  </div>
                  <div>
                    <label className="form-label">Purpose *</label>
                    <textarea className="form-control" rows="3" required value={form.purpose} onChange={(e) => setForm({ ...form, purpose: e.target.value })} />
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="fac-btn fac-btn-outline" onClick={() => setModal(false)}>Cancel</button>
                  <button type="submit" className="fac-btn fac-btn-primary">Submit On-Duty</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
