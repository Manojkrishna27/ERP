import React, { useState } from 'react';
import { FaPlus, FaEnvelope, FaPhone, FaBriefcase, FaExclamationTriangle } from 'react-icons/fa';
import { useHod } from '../../data/HodContext';

const StatusBadge = ({ status }) => {
  const ok = status === 'Active';
  return (
    <span style={{
      fontSize: '0.7rem', fontWeight: 600,
      padding: '3px 10px', borderRadius: 999,
      background: ok ? '#e7f6ed' : '#fff0f0',
      color: ok ? '#29935c' : '#c14c4c'
    }}>{status}</span>
  );
};

const WorkloadBar = ({ current, max }) => {
  const pct = Math.min((current / max) * 100, 100);
  const color = pct >= 100 ? '#c14c4c' : pct >= 88 ? '#d58b35' : '#bd941d';
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', marginBottom: 4, fontWeight: 600 }}>
        <span style={{ color }}>{current} hrs/wk</span>
        <span style={{ color: '#9aa5b5' }}>max {max}</span>
      </div>
      <div style={{ height: 6, background: '#edf0f5', borderRadius: 999, overflow: 'hidden' }}>
        <div style={{ height: '100%', width: `${pct}%`, background: color, borderRadius: 999 }} />
      </div>
    </div>
  );
};

const CompliancePill = ({ pct }) => (
  <span style={{
    fontSize: '0.72rem', fontWeight: 700,
    padding: '3px 10px', borderRadius: 999,
    background: pct >= 95 ? '#e7f6ed' : pct >= 85 ? '#fff0df' : '#fff0f0',
    color: pct >= 95 ? '#29935c' : pct >= 85 ? '#d58b35' : '#c14c4c'
  }}>{pct}%</span>
);

export default function HodFaculty() {
  const { facultyList, updateFacultyWorkload } = useHod();
  const [selected, setSelected] = useState(facultyList[0]);
  const [tab, setTab] = useState('profiles');
  const [modal, setModal] = useState(false);
  const [sub, setSub] = useState('');

  const addSubject = e => {
    e.preventDefault();
    if (!sub.trim()) return;
    const updated = [...selected.subjects, sub.trim()];
    updateFacultyWorkload(selected.empId, updated);
    setSelected(prev => ({ ...prev, subjects: updated, workloadHours: updated.length * 4 }));
    setSub(''); setModal(false);
  };

  const tabs = [
    { id: 'profiles',    label: 'Profiles & Workload' },
    { id: 'assignments', label: 'Subject Allocation Matrix' },
    { id: 'compliance',  label: 'Compliance Audit' },
  ];

  return (
    <div>
      <div style={{ display: 'flex', gap: 4, background: 'white', padding: 4, borderRadius: 10, border: '1px solid #e9edf4', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{
            padding: '0.42rem 0.95rem', border: 'none', borderRadius: 8, fontSize: '0.84rem',
            fontWeight: tab === t.id ? 700 : 500, cursor: 'pointer',
            background: tab === t.id ? '#f5c842' : 'transparent',
            color: tab === t.id ? '#10264b' : '#8290a6', transition: 'all 0.15s',
            boxShadow: tab === t.id ? '0 2px 8px rgba(245,200,66,0.28)' : 'none'
          }}>{t.label}</button>
        ))}
      </div>

      {/* PROFILES */}
      {tab === 'profiles' && (
        <div className="row g-3">
          <div className="col-12 col-xl-4">
            <div className="hod-card mb-0">
              <div className="hod-card-header">
                <span className="hod-card-title">Faculty Roster</span>
                <span className="hod-badge hod-badge-gray">{facultyList.length} members</span>
              </div>
              {facultyList.map((f, i) => (
                <div
                  key={f.id}
                  onClick={() => setSelected(f)}
                  style={{
                    padding: '0.9rem 1.1rem',
                    cursor: 'pointer',
                    borderBottom: i < facultyList.length - 1 ? '1px solid #edf0f5' : 'none',
                    background: selected.id === f.id ? '#fff8e7' : 'white',
                    borderLeft: selected.id === f.id ? '3px solid #f5c842' : '3px solid transparent',
                    transition: 'all 0.15s'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.84rem', color: '#172b4d' }}>{f.name}</div>
                      <div style={{ fontSize: '0.72rem', color: '#8290a6', marginTop: 2 }}>{f.designation}</div>
                    </div>
                    <StatusBadge status={f.status} />
                  </div>
                  <WorkloadBar current={f.workloadHours} max={f.maxWorkload} />
                </div>
              ))}
            </div>
          </div>

          <div className="col-12 col-xl-8">
            <div className="hod-card mb-0">
              <div className="hod-card-header">
                <div>
                  <span className="hod-card-title">{selected.name}</span>
                  <div style={{ fontSize: '0.74rem', color: '#8290a6', marginTop: 3, fontWeight: 400 }}>{selected.designation} · {selected.empId}</div>
                </div>
                <button className="hod-btn hod-btn-primary hod-btn-sm" onClick={() => setModal(true)}>
                  <FaPlus /> Assign Subject
                </button>
              </div>
              <div className="hod-card-body">
                {/* Contact + Specialization */}
                <div className="row g-3 mb-4">
                  <div className="col-md-6">
                    <div style={{ padding: '0.9rem', borderRadius: 10, border: '1px solid #e9edf4', background: '#f9fafc' }}>
                      <div style={{ fontSize: '0.72rem', color: '#9aa5b5', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.4px', marginBottom: 8 }}>Contact</div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 5, fontSize: '0.82rem', color: '#53627b' }}>
                        <FaEnvelope style={{ color: '#bd941d', flexShrink: 0 }} /> {selected.email}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: '0.82rem', color: '#53627b' }}>
                        <FaPhone style={{ color: '#bd941d', flexShrink: 0 }} /> {selected.phone}
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div style={{ padding: '0.9rem', borderRadius: 10, border: '1px solid #e9edf4', background: '#f9fafc' }}>
                      <div style={{ fontSize: '0.72rem', color: '#9aa5b5', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.4px', marginBottom: 8 }}>Specialization</div>
                      <div style={{ fontSize: '0.84rem', fontWeight: 700, color: '#9b761e', marginBottom: 4 }}>{selected.specialization}</div>
                      <div style={{ fontSize: '0.72rem', color: '#8290a6' }}>{selected.menteesCount} Assigned Mentees</div>
                    </div>
                  </div>
                </div>

                {/* Subjects */}
                <div style={{ marginBottom: '1.25rem' }}>
                  <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#8290a6', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 8 }}>Teaching Assignments</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {selected.subjects.map((s, i) => (
                      <div key={i} style={{
                        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                        padding: '0.65rem 0.9rem', borderRadius: 8, border: '1px solid #e9edf4', background: '#f9fafc'
                      }}>
                        <span style={{ fontWeight: 600, fontSize: '0.84rem', color: '#172b4d' }}>{s}</span>
                        <span className="hod-badge hod-badge-gold" style={{ fontSize: '0.68rem' }}>4 hrs/wk</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Responsibilities */}
                <div style={{ marginBottom: '1.25rem' }}>
                  <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#8290a6', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 8 }}>Responsibilities</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {selected.responsibilities.map((r, i) => (
                      <span key={i} style={{
                        fontSize: '0.76rem', fontWeight: 500, padding: '4px 10px', borderRadius: 6,
                        background: '#edf0f5', color: '#53627b', border: '1px solid #e9edf4',
                        display: 'inline-flex', alignItems: 'center', gap: 5
                      }}>
                        <FaBriefcase style={{ color: '#bd941d', fontSize: '0.65rem' }} />{r}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Compliance Stats */}
                <div className="row g-3">
                  <div className="col-6">
                    <div style={{ padding: '0.9rem', borderRadius: 10, border: '1px solid #e9edf4', textAlign: 'center', background: '#f9fafc' }}>
                      <div style={{ fontSize: '1.6rem', fontWeight: 800, color: selected.attendanceCompliance >= 95 ? '#29935c' : '#d58b35', letterSpacing: '-0.5px' }}>
                        {selected.attendanceCompliance}%
                      </div>
                      <div style={{ fontSize: '0.72rem', color: '#8290a6', marginTop: 3, fontWeight: 500 }}>Attendance Entry Rate</div>
                    </div>
                  </div>
                  <div className="col-6">
                    <div style={{ padding: '0.9rem', borderRadius: 10, border: '1px solid #e9edf4', textAlign: 'center', background: '#f9fafc' }}>
                      <div style={{ fontSize: '1.6rem', fontWeight: 800, color: selected.marksSubmissionRate >= 95 ? '#29935c' : '#d58b35', letterSpacing: '-0.5px' }}>
                        {selected.marksSubmissionRate}%
                      </div>
                      <div style={{ fontSize: '0.72rem', color: '#8290a6', marginTop: 3, fontWeight: 500 }}>Marks Submission Rate</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ALLOCATION MATRIX */}
      {tab === 'assignments' && (
        <div className="hod-card">
          <div className="hod-card-header">
            <span className="hod-card-title">Subject & Mentorship Allocation Matrix</span>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table className="table mb-0" style={{ fontSize: '0.84rem' }}>
              <thead><tr style={{ background: '#f9fafc', borderBottom: '1px solid #e9edf4' }}>
                {['Faculty','Subjects Assigned','Weekly Load','Mentees','Primary Role',''].map(h=><th key={h} style={{ padding: '0.65rem 1rem', fontSize: '0.72rem', textTransform: 'uppercase', color: '#8290a6', fontWeight: 600 }}>{h}</th>)}
              </tr></thead>
              <tbody>
                {facultyList.map((f, i) => (
                  <tr key={f.id} style={{ borderBottom: i<facultyList.length-1 ? '1px solid #edf0f5':'none' }}>
                    <td style={{ padding: '0.9rem 1rem' }}>
                      <div style={{ fontWeight: 700, color: '#172b4d', fontSize: '0.84rem' }}>{f.name}</div>
                      <div style={{ fontSize: '0.72rem', color: '#8290a6', marginTop: 2 }}>{f.designation}</div>
                    </td>
                    <td style={{ padding: '0.9rem 1rem' }}>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                        {f.subjects.map((s,j) => <span key={j} className="hod-badge hod-badge-gray" style={{ fontSize: '0.68rem' }}>{s}</span>)}
                      </div>
                    </td>
                    <td style={{ padding: '0.9rem 1rem' }}>
                      <span style={{ fontWeight: 700, color: f.workloadHours >= f.maxWorkload ? '#c14c4c' : '#9b761e' }}>{f.workloadHours}</span>
                      <span style={{ color: '#9aa5b5', fontSize: '0.78rem' }}>/{f.maxWorkload} hrs</span>
                    </td>
                    <td style={{ padding: '0.9rem 1rem' }}>
                      <span className="hod-badge hod-badge-teal">{f.menteesCount}</span>
                    </td>
                    <td style={{ padding: '0.9rem 1rem', fontSize: '0.78rem', color: '#8290a6', maxWidth: 180 }}>{f.responsibilities[0]}</td>
                    <td style={{ padding: '0.9rem 1rem', textAlign: 'right' }}>
                      <button className="hod-btn hod-btn-ghost hod-btn-sm" onClick={() => { setSelected(f); setModal(true); }}>Modify</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* COMPLIANCE */}
      {tab === 'compliance' && (
        <div className="hod-card">
          <div className="hod-card-header">
            <span className="hod-card-title">Attendance Entry & Marks Submission Compliance</span>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table className="table mb-0" style={{ fontSize: '0.84rem' }}>
              <thead><tr style={{ background: '#f9fafc', borderBottom: '1px solid #e9edf4' }}>
                {['Faculty','Designation','Attendance Logging','CT-1 Marks Submission','HOD Alert'].map(h=><th key={h} style={{ padding: '0.65rem 1rem', fontSize: '0.72rem', textTransform: 'uppercase', color: '#8290a6', fontWeight: 600 }}>{h}</th>)}
              </tr></thead>
              <tbody>
                {facultyList.map((f, i) => (
                  <tr key={f.id} style={{ borderBottom: i<facultyList.length-1 ? '1px solid #edf0f5':'none' }}>
                    <td style={{ padding: '0.9rem 1rem', fontWeight: 700, color: '#172b4d' }}>{f.name}</td>
                    <td style={{ padding: '0.9rem 1rem', fontSize: '0.78rem', color: '#8290a6' }}>{f.designation}</td>
                    <td style={{ padding: '0.9rem 1rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <CompliancePill pct={f.attendanceCompliance} />
                        <div style={{ flex: 1, maxWidth: 100, height: 6, background: '#edf0f5', borderRadius: 999, overflow: 'hidden' }}>
                          <div style={{ height: '100%', width: `${f.attendanceCompliance}%`, background: f.attendanceCompliance >= 95 ? '#29935c' : '#d58b35', borderRadius: 999 }} />
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '0.9rem 1rem' }}>
                      {f.marksSubmissionRate >= 95
                        ? <span className="hod-badge hod-badge-green">Fully Submitted</span>
                        : <span className="hod-badge hod-badge-amber">{f.marksSubmissionRate}% — Pending</span>}
                    </td>
                    <td style={{ padding: '0.9rem 1rem', fontSize: '0.78rem' }}>
                      {f.attendanceCompliance < 90
                        ? <span style={{ color: '#c14c4c', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 5 }}><FaExclamationTriangle /> Notice Issued</span>
                        : <span style={{ color: '#29935c', fontWeight: 500 }}>Satisfactory</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ASSIGN MODAL */}
      {modal && (
        <div className="modal show d-block" style={{ background: 'rgba(15,45,86,0.5)', backdropFilter: 'blur(3px)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Assign Subject to {selected.name}</h5>
                <button className="btn-close" onClick={() => setModal(false)} />
              </div>
              <form onSubmit={addSubject}>
                <div className="modal-body">
                  <label className="form-label">Course / Section</label>
                  <input className="form-control" placeholder="e.g. CS609: NLP (CSE-B)" required value={sub} onChange={e => setSub(e.target.value)} />
                  <div style={{ marginTop: '0.75rem', padding: '0.75rem', borderRadius: 8, background: '#fff5d8', border: '1px solid #f5c842', fontSize: '0.78rem', color: '#9b761e' }}>
                    Current load: <strong>{selected.workloadHours} hrs/wk</strong>. This adds 4 more hours.
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="hod-btn hod-btn-ghost" onClick={() => setModal(false)}>Cancel</button>
                  <button type="submit" className="hod-btn hod-btn-primary">Assign</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
