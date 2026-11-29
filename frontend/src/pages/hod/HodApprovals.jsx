import React, { useState } from 'react';
import { FaCheck, FaTimes, FaFilter, FaFileAlt, FaClipboardCheck, FaCheckCircle, FaClipboardList, FaEdit, FaBriefcase, FaMedkit, FaLock } from 'react-icons/fa';
import { useHod } from '../../data/HodContext';

const priorityColor = {
  Critical: { bg: '#FEE2E2', color: '#DC2626' },
  High:     { bg: '#FEF3C7', color: '#D97706' },
  Medium:   { bg: '#fff3b8', color: '#594400' },
  Low:      { bg: '#F1F5F9', color: '#64748B' },
};

const typeColor = {
  'Course & Lesson Plan':          { bg: '#EDE9FE', color: '#7C3AED' },
  'Internal Marks Submission':     { bg: '#CCFBF1', color: '#0D9488' },
  'Faculty On-Duty Request':       { bg: '#FEF3C7', color: '#D97706' },
  'Lab Resource Allocation':       { bg: '#fff3b8', color: '#594400' },
  'Student Medical Leave Exemption': { bg: '#DCFCE7', color: '#16A34A' },
};

export default function HodApprovals() {
  const { approvals, handleApproveRequest, handleReturnRequest } = useHod();
  const [tab, setTab] = useState('pending');
  const [filterType, setFilterType] = useState('ALL');
  const [selected, setSelected] = useState(null);
  const [remarks, setRemarks] = useState('');
  const [action, setAction] = useState(null); // 'approve' | 'return'

  const pending = approvals.filter(a => a.status === 'Pending');
  const history = approvals.filter(a => a.status !== 'Pending');

  const list = (tab === 'pending' ? pending : history).filter(
    item => filterType === 'ALL' || item.type === filterType
  );

  const openAction = (item, act) => { setSelected(item); setAction(act); setRemarks(''); };

  const confirm = () => {
    if (!selected) return;
    if (action === 'approve') handleApproveRequest(selected.id, remarks || 'Approved by HOD');
    else handleReturnRequest(selected.id, remarks || 'Returned — please revise');
    setSelected(null); setAction(null); setRemarks('');
  };

  return (
    <div>
      {/* TAB BAR + FILTER */}
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div style={{ display: 'flex', gap: 4, background: 'white', padding: 4, borderRadius: 10, border: '1px solid #E2E8F0' }}>
          {[
            { id: 'pending', label: `Pending Queue (${pending.length})` },
            { id: 'history', label: `History (${history.length})` },
          ].map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              padding: '0.42rem 0.95rem', border: 'none', borderRadius: 8, fontSize: '0.84rem',
              fontWeight: tab === t.id ? 700 : 500, cursor: 'pointer',
              background: tab === t.id ? '#ffc817' : 'transparent',
              color: tab === t.id ? '#10234a' : '#64748B', transition: 'all 0.15s',
              boxShadow: tab === t.id ? '0 2px 8px rgba(255,200,23,0.35)' : 'none'
            }}>{t.label}</button>
          ))}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <FaFilter style={{ color: '#94A3B8', fontSize: '0.78rem' }} />
          <select className="form-select form-select-sm" style={{ width: 220, fontSize: '0.82rem' }} value={filterType} onChange={e => setFilterType(e.target.value)}>
            <option value="ALL">All Request Types</option>
            <option value="Course & Lesson Plan">Course & Lesson Plans</option>
            <option value="Internal Marks Submission">Internal Marks</option>
            <option value="Faculty On-Duty Request">Faculty On-Duty</option>
            <option value="Lab Resource Allocation">Lab Allocation</option>
            <option value="Student Medical Leave Exemption">Medical Condonation</option>
          </select>
        </div>
      </div>

      <div className="row g-3">
        {/* MAIN LIST */}
        <div className="col-12 col-xl-8">
          <div className="hod-card mb-0">
            <div className="hod-card-header">
              <span className="hod-card-title">
                <FaClipboardCheck style={{ color: '#dcae18' }} />
                {tab === 'pending' ? 'Requests Awaiting HOD Decision' : 'Processed Requests'}
              </span>
              <span className="hod-badge hod-badge-gray">{list.length} items</span>
            </div>
            {list.length === 0 ? (
              <div className="hod-empty">
                <FaCheckCircle className="hod-empty-icon" style={{ color: '#16A34A', opacity: 0.85 }} />
                <p className="hod-empty-text">All items have been processed — inbox is clear.</p>
              </div>
            ) : (
              <div>
                {list.map((item, i) => {
                  const pc = priorityColor[item.priority] || priorityColor.Low;
                  const tc = typeColor[item.type] || { bg: '#F1F5F9', color: '#64748B' };
                  return (
                    <div
                      key={item.id}
                      style={{
                        padding: '1.1rem 1.25rem',
                        borderBottom: i < list.length - 1 ? '1px solid #F1F5F9' : 'none',
                        display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'flex-start'
                      }}
                    >
                      <div style={{ flex: 1, minWidth: 220 }}>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 7, alignItems: 'center' }}>
                          <span style={{ fontSize: '0.68rem', fontWeight: 700, padding: '2px 9px', borderRadius: 999, background: tc.bg, color: tc.color }}>{item.type}</span>
                          <span style={{ fontSize: '0.68rem', fontWeight: 700, padding: '2px 9px', borderRadius: 999, background: pc.bg, color: pc.color }}>{item.priority}</span>
                          <span style={{ fontSize: '0.68rem', color: '#94A3B8', fontWeight: 500 }}>{item.submittedDate}</span>
                        </div>
                        <div style={{ fontWeight: 700, color: '#1E293B', fontSize: '0.9rem', marginBottom: 4, lineHeight: 1.3 }}>{item.title}</div>
                        <div style={{ fontSize: '0.78rem', color: '#64748B', marginBottom: 6 }}>Submitted by: <strong>{item.applicant}</strong></div>
                        <p style={{ fontSize: '0.78rem', color: '#475569', margin: 0, lineHeight: 1.5 }}>{item.details}</p>
                        {item.attachmentName && (
                          <div style={{ marginTop: 8, display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: '0.74rem', color: '#594400', background: '#fff3b8', border: '1px solid #f6d96b', padding: '3px 10px', borderRadius: 6, fontWeight: 600 }}>
                            <FaFileAlt /> {item.attachmentName}
                          </div>
                        )}
                        {item.remarks && (
                          <div style={{ marginTop: 6, fontSize: '0.76rem', color: item.status === 'Approved' ? '#16A34A' : '#DC2626', fontWeight: 500 }}>
                            Remarks: {item.remarks}
                          </div>
                        )}
                      </div>
                      {tab === 'pending' && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                          <button
                            className="hod-btn hod-btn-success hod-btn-sm"
                            style={{ minWidth: 90 }}
                            onClick={() => openAction(item, 'approve')}
                          >
                            <FaCheck style={{ fontSize: '0.68rem' }} /> Approve
                          </button>
                          <button
                            className="hod-btn hod-btn-sm"
                            style={{ minWidth: 90, background: 'transparent', border: '1.5px solid #DC2626', color: '#DC2626' }}
                            onClick={() => openAction(item, 'return')}
                          >
                            <FaTimes style={{ fontSize: '0.68rem' }} /> Return
                          </button>
                        </div>
                      )}
                      {tab === 'history' && (
                        <span style={{
                          fontSize: '0.72rem', fontWeight: 700, padding: '4px 12px', borderRadius: 999,
                          background: item.status === 'Approved' ? '#DCFCE7' : '#FEE2E2',
                          color: item.status === 'Approved' ? '#16A34A' : '#DC2626'
                        }}>
                          {item.status}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* REGULATORY PANEL */}
        <div className="col-12 col-xl-4">
          <div className="hod-card">
            <div className="hod-card-header">
              <span className="hod-card-title">HOD Delegation Scope</span>
            </div>
            <div className="hod-card-body" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {[
                { Icon: FaClipboardList, title: 'Internal Marks', desc: 'Must be countersigned by HOD before export to CoE.' },
                { Icon: FaEdit, title: 'Syllabus Alterations', desc: 'Changes >15% require departmental committee review.' },
                { Icon: FaBriefcase, title: 'Faculty On-Duty', desc: 'Up to 6 working days per semester under HOD sanction.' },
                { Icon: FaMedkit, title: 'Medical Condonation', desc: 'Max 10% attendance dispensation with hospital proof.' },
              ].map((r, i) => (
                <div key={i} style={{ padding: '0.9rem', borderRadius: 10, border: '1px solid #E2E8F0', background: '#FAFCFF' }}>
                  <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                    <r.Icon style={{ fontSize: '1.05rem', color: '#dcae18', marginTop: 2, flexShrink: 0 }} />
                    <div>
                      <div style={{ fontWeight: 700, color: '#1E293B', fontSize: '0.84rem', marginBottom: 3 }}>{r.title}</div>
                      <p style={{ margin: 0, fontSize: '0.76rem', color: '#64748B', lineHeight: 1.4 }}>{r.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
              <div style={{ padding: '0.75rem', borderRadius: 8, background: '#fff3b8', border: '1px solid #f6d96b', fontSize: '0.76rem', color: '#594400', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8 }}>
                <FaLock style={{ flexShrink: 0 }} />
                <span>All decisions are cryptographically time-stamped with your HOD digital credential.</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CONFIRM MODAL */}
      {selected && (
        <div className="modal show d-block" style={{ background: 'rgba(15,45,86,0.5)', backdropFilter: 'blur(3px)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header" style={{ borderBottom: '1px solid #F1F5F9' }}>
                <h5 className="modal-title" style={{ color: action === 'approve' ? '#16A34A' : '#DC2626' }}>
                  {action === 'approve' ? '✓ Approve' : '✗ Return'} Request
                </h5>
                <button className="btn-close" onClick={() => setSelected(null)} />
              </div>
              <div className="modal-body">
                <div style={{ padding: '0.9rem', borderRadius: 10, background: '#F8FAFC', border: '1px solid #E2E8F0', marginBottom: '1rem' }}>
                  <div style={{ fontWeight: 700, color: '#1E293B', marginBottom: 4 }}>{selected.title}</div>
                  <div style={{ fontSize: '0.78rem', color: '#64748B' }}>by {selected.applicant}</div>
                </div>
                <label className="form-label">HOD Remarks / Conditions</label>
                <textarea className="form-control" rows={3} placeholder="Enter official remarks..." value={remarks} onChange={e => setRemarks(e.target.value)} />
              </div>
              <div className="modal-footer">
                <button className="hod-btn hod-btn-ghost" onClick={() => setSelected(null)}>Cancel</button>
                {action === 'approve' ? (
                  <button className="hod-btn hod-btn-success" onClick={confirm}><FaCheck /> Confirm Approval</button>
                ) : (
                  <button className="hod-btn hod-btn-danger" onClick={confirm}><FaTimes /> Return to Applicant</button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
