import { useState } from 'react';
import { CalendarOff, Plus } from 'lucide-react';
import { useFaculty } from '../../data/useFaculty';

export default function FacultyLeaveRequests() {
  const { leaveRequests, addLeaveRequest } = useFaculty();
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ type: 'Casual Leave', fromDate: '', toDate: '', days: 1, reason: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.fromDate || !form.toDate || !form.reason.trim()) return;
    addLeaveRequest({ ...form, days: Number(form.days) });
    setModal(false);
    setForm({ type: 'Casual Leave', fromDate: '', toDate: '', days: 1, reason: '' });
  };

  return (
    <div className="fac-page">
      <div className="fac-welcome">
        <div>
          <span className="fac-eyebrow">REQUESTS &amp; ADMINISTRATION</span>
          <h1>Leave Requests</h1>
          <p>Apply for leave and track HOD approval status.</p>
        </div>
        <button type="button" className="fac-btn fac-btn-primary" onClick={() => setModal(true)}>
          <Plus size={16} /> Apply for Leave
        </button>
      </div>

      <div className="fac-card">
        <div className="fac-card-header">
          <span className="fac-card-title"><CalendarOff size={17} style={{ color: '#bd941d' }} /> Leave History ({leaveRequests.length})</span>
        </div>
        <div className="table-responsive">
          <table className="fac-table">
            <thead><tr><th>Leave Type</th><th>From</th><th>To</th><th>Days</th><th>Reason</th><th>Applied On</th><th>Status</th></tr></thead>
            <tbody>
              {leaveRequests.map(l => (
                <tr key={l.id}>
                  <td style={{ fontWeight: 700 }}>{l.type}</td>
                  <td>{l.fromDate}</td>
                  <td>{l.toDate}</td>
                  <td>{l.days}</td>
                  <td style={{ maxWidth: 280 }}>{l.reason}</td>
                  <td>{l.appliedDate}</td>
                  <td><span className={`fac-badge ${l.status === 'Approved' ? 'fac-badge-green' : 'fac-badge-amber'}`}>{l.status}</span></td>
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
                <h5 className="modal-title">Apply for Leave</h5>
                <button type="button" className="btn-close" onClick={() => setModal(false)} />
              </div>
              <form onSubmit={handleSubmit}>
                <div className="modal-body d-flex flex-column gap-3">
                  <div>
                    <label className="form-label">Leave Category</label>
                    <select className="form-select" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                      <option>Casual Leave</option>
                      <option>Medical Leave</option>
                      <option>Earned Leave</option>
                      <option>Academic Leave</option>
                    </select>
                  </div>
                  <div className="row g-2">
                    <div className="col-5">
                      <label className="form-label">From *</label>
                      <input type="date" className="form-control" required value={form.fromDate} onChange={(e) => setForm({ ...form, fromDate: e.target.value })} />
                    </div>
                    <div className="col-5">
                      <label className="form-label">To *</label>
                      <input type="date" className="form-control" required value={form.toDate} onChange={(e) => setForm({ ...form, toDate: e.target.value })} />
                    </div>
                    <div className="col-2">
                      <label className="form-label">Days</label>
                      <input type="number" min="1" max="30" className="form-control" value={form.days} onChange={(e) => setForm({ ...form, days: e.target.value })} />
                    </div>
                  </div>
                  <div>
                    <label className="form-label">Reason &amp; Alternate Class Arrangement *</label>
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
