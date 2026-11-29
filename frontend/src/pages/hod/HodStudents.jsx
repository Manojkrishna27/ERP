import React, { useState } from 'react';
import { FaSearch, FaExclamationTriangle, FaCheckCircle, FaCommentMedical, FaChevronRight, FaUserGraduate } from 'react-icons/fa';
import { useHod } from '../../data/HodContext';

const RiskPill = ({ level }) => {
  const cfg = {
    Critical: { bg: '#FEE2E2', color: '#DC2626' },
    Moderate: { bg: '#FEF3C7', color: '#D97706' },
    Low:      { bg: '#DCFCE7', color: '#16A34A' },
  }[level] || { bg: '#F1F5F9', color: '#64748B' };
  return (
    <span style={{ fontSize: '0.72rem', fontWeight: 600, padding: '3px 10px', borderRadius: 999, background: cfg.bg, color: cfg.color }}>
      {level}
    </span>
  );
};

export default function HodStudents() {
  const { students, addStudentConcern } = useHod();
  const [selected, setSelected] = useState(students.find(s => s.riskLevel === 'Critical') || students[0]);
  const [filterRisk, setFilterRisk] = useState('ALL');
  const [search, setSearch] = useState('');
  const [modal, setModal] = useState(false);
  const [concern, setConcern] = useState('');

  const submit = e => {
    e.preventDefault();
    if (!concern.trim()) return;
    addStudentConcern(selected.rollNo, concern.trim());
    setConcern(''); setModal(false);
  };

  const filtered = students.filter(s => {
    const rOk = filterRisk === 'ALL' || s.riskLevel === filterRisk;
    const q = search.toLowerCase();
    return rOk && (s.name.toLowerCase().includes(q) || s.rollNo.toLowerCase().includes(q) || s.regNo.includes(q));
  });

  const critical = students.filter(s => s.attendance < 75).length;

  return (
    <div>
      {/* KPI SUMMARY */}
      <div className="row g-3 mb-4">
        {[
          { val: critical, label: 'Below 75% Attendance', sub: 'Exam Hall Ticket Risk', color: '#DC2626', bg: '#FEE2E2', icon: FaExclamationTriangle },
          { val: students.filter(s=>s.riskLevel==='Critical').length, label: 'Critical Risk Students', sub: 'Needs Immediate Intervention', color: '#D97706', bg: '#FEF3C7', icon: FaExclamationTriangle },
          { val: 100, label: 'Mentor Coverage', sub: '28 Mentors Assigned', color: '#16A34A', bg: '#DCFCE7', icon: FaCheckCircle, suffix: '%' },
        ].map((k, i) => (
          <div key={i} className="col-12 col-md-4">
            <div style={{
              padding: '1.1rem 1.25rem', borderRadius: 12,
              background: 'white', border: `1px solid ${k.bg}`,
              borderLeft: `4px solid ${k.color}`,
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              boxShadow: '0 1px 4px rgba(15,45,86,0.06)'
            }}>
              <div>
                <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.4px', marginBottom: 4 }}>{k.label}</div>
                <div style={{ fontSize: '1.75rem', fontWeight: 800, color: k.color, letterSpacing: '-1px', lineHeight: 1 }}>{k.val}{k.suffix || ''}</div>
                <div style={{ fontSize: '0.72rem', color: '#94A3B8', marginTop: 3 }}>{k.sub}</div>
              </div>
              <div style={{ width: 48, height: 48, borderRadius: 12, background: k.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem', color: k.color }}>
                <k.icon />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* FILTER ROW */}
      <div className="d-flex flex-wrap gap-2 mb-3">
        <div style={{ position: 'relative', flex: '1 1 240px', maxWidth: 320 }}>
          <FaSearch style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: '#94A3B8', fontSize: '0.78rem' }} />
          <input className="form-control" style={{ paddingLeft: 32, fontSize: '0.84rem' }} placeholder="Search by roll no, reg no, or name..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <select className="form-select" style={{ width: 'auto', flex: '0 0 auto', fontSize: '0.84rem' }} value={filterRisk} onChange={e => setFilterRisk(e.target.value)}>
          <option value="ALL">All Risk Categories</option>
          <option value="Critical">Critical</option>
          <option value="Moderate">Moderate</option>
          <option value="Low">Low Risk</option>
        </select>
      </div>

      {/* ROSTER + DOSSIER */}
      <div className="row g-3">
        <div className="col-12 col-xl-7">
          <div className="hod-card mb-0">
            <div className="hod-card-header">
              <span className="hod-card-title">Department Student Roster</span>
              <span className="hod-badge hod-badge-gray">{filtered.length} students</span>
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table className="table mb-0" style={{ fontSize: '0.84rem' }}>
                <thead><tr style={{ background: '#F8FAFC', borderBottom: '1px solid #E2E8F0' }}>
                  {['Student','Sem / Section','CGPA','Attendance','Risk',''].map(h=><th key={h} style={{ padding: '0.65rem 1rem', fontSize: '0.72rem', textTransform: 'uppercase', color: '#64748B', fontWeight: 600 }}>{h}</th>)}
                </tr></thead>
                <tbody>
                  {filtered.map((s, i) => (
                    <tr key={s.rollNo} style={{
                      borderBottom: i < filtered.length - 1 ? '1px solid #F1F5F9' : 'none',
                      background: selected?.rollNo === s.rollNo ? '#fff9e8' : 'white',
                      cursor: 'pointer'
                    }} onClick={() => setSelected(s)}>
                      <td style={{ padding: '0.9rem 1rem' }}>
                        <div style={{ fontWeight: 700, color: '#1E293B', fontSize: '0.84rem' }}>{s.name}</div>
                        <div style={{ fontSize: '0.68rem', color: '#94A3B8', marginTop: 2 }}>{s.rollNo} · {s.regNo}</div>
                      </td>
                      <td style={{ padding: '0.9rem 1rem' }}>
                        <div style={{ fontWeight: 500, color: '#475569', fontSize: '0.82rem' }}>Sem {s.semester}</div>
                        <div style={{ fontSize: '0.72rem', color: '#94A3B8' }}>{s.section}</div>
                      </td>
                      <td style={{ padding: '0.9rem 1rem', fontWeight: 700, color: s.cgpa >= 8 ? '#16A34A' : s.cgpa >= 7 ? '#594400' : '#D97706' }}>{s.cgpa}</td>
                      <td style={{ padding: '0.9rem 1rem', fontWeight: 700, color: s.attendance < 75 ? '#DC2626' : '#16A34A' }}>{s.attendance}%</td>
                      <td style={{ padding: '0.9rem 1rem' }}><RiskPill level={s.riskLevel} /></td>
                      <td style={{ padding: '0.9rem 1rem', textAlign: 'right' }}>
                        <FaChevronRight style={{ color: '#94A3B8', fontSize: '0.78rem' }} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* DOSSIER */}
        <div className="col-12 col-xl-5">
          {selected ? (
            <div className="hod-card mb-0">
              <div className="hod-card-header">
                <div>
                  <span className="hod-card-title">{selected.name}</span>
                  <div style={{ fontSize: '0.74rem', color: '#64748B', marginTop: 3, fontWeight: 400 }}>{selected.rollNo} · {selected.section} · Sem {selected.semester}</div>
                </div>
                <button className="hod-btn hod-btn-danger hod-btn-sm" onClick={() => setModal(true)}>
                  <FaCommentMedical style={{ fontSize: '0.72rem' }} /> Log Concern
                </button>
              </div>
              <div className="hod-card-body">
                {/* Stats row */}
                <div className="row g-2 mb-4">
                  {[
                    { label: 'CGPA', val: selected.cgpa, color: '#10234a' },
                    { label: 'Attendance', val: `${selected.attendance}%`, color: selected.attendance < 75 ? '#DC2626' : '#16A34A' },
                    { label: 'Dues (₹)', val: selected.duesPending ? `₹${selected.duesPending.toLocaleString()}` : '0', color: selected.duesPending > 0 ? '#D97706' : '#16A34A' },
                  ].map(k => (
                    <div key={k.label} className="col-4">
                      <div style={{ padding: '0.75rem', borderRadius: 10, border: '1px solid #E2E8F0', textAlign: 'center', background: '#FAFCFF' }}>
                        <div style={{ fontSize: '1.25rem', fontWeight: 800, color: k.color, lineHeight: 1 }}>{k.val}</div>
                        <div style={{ fontSize: '0.68rem', color: '#94A3B8', marginTop: 3, fontWeight: 500 }}>{k.label}</div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Mentor + Standing */}
                <div style={{ padding: '0.9rem', borderRadius: 10, border: '1px solid #E2E8F0', background: '#FAFCFF', marginBottom: '1rem' }}>
                  <div style={{ fontSize: '0.72rem', color: '#94A3B8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.4px', marginBottom: 4 }}>Assigned Mentor</div>
                  <div style={{ fontWeight: 700, color: '#594400', fontSize: '0.84rem' }}>{selected.mentor}</div>
                  <div style={{ fontSize: '0.74rem', color: '#64748B', marginTop: 2 }}>Standing: {selected.history.standing}</div>
                </div>

                {/* Sem progression */}
                <div style={{ marginBottom: '1rem' }}>
                  <div style={{ fontSize: '0.72rem', color: '#64748B', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.4px', marginBottom: 8 }}>Semester GPA History</div>
                  <div style={{ display: 'flex', gap: 6 }}>
                    {selected.history.pastSems.map((gpa, idx) => (
                      <div key={idx} style={{ flex: 1, padding: '0.5rem 0.3rem', borderRadius: 8, border: '1px solid #E2E8F0', textAlign: 'center', background: gpa >= 7.5 ? '#F0FDF4' : gpa >= 6 ? '#FFFBEB' : '#FEF2F2' }}>
                        <div style={{ fontSize: '0.68rem', color: '#94A3B8' }}>S{idx+1}</div>
                        <div style={{ fontWeight: 700, fontSize: '0.84rem', color: gpa >= 7.5 ? '#16A34A' : gpa >= 6 ? '#D97706' : '#DC2626' }}>{gpa}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Concerns */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                    <div style={{ fontSize: '0.72rem', color: '#64748B', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.4px' }}>Concerns on Record</div>
                    <span style={{ fontSize: '0.72rem', fontWeight: 700, padding: '2px 8px', borderRadius: 999, background: selected.flaggedConcerns > 0 ? '#FEE2E2' : '#DCFCE7', color: selected.flaggedConcerns > 0 ? '#DC2626' : '#16A34A' }}>
                      {selected.flaggedConcerns} flags
                    </span>
                  </div>
                  {selected.concerns && selected.concerns.length > 0 ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                      {selected.concerns.map((c, i) => (
                        <div key={i} style={{ padding: '0.75rem', borderRadius: 8, border: '1px solid #FEE2E2', background: '#FFF7F7', borderLeft: '3px solid #DC2626' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', fontWeight: 600, marginBottom: 4 }}>
                            <span style={{ color: '#DC2626' }}>by {c.by}</span>
                            <span style={{ color: '#94A3B8' }}>{c.date}</span>
                          </div>
                          <p style={{ margin: 0, fontSize: '0.78rem', color: '#475569', lineHeight: 1.4 }}>{c.text}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div style={{ padding: '0.75rem', borderRadius: 8, background: '#F7FFF7', border: '1px solid #DCFCE7', fontSize: '0.78rem', color: '#16A34A', fontWeight: 500 }}>
                      ✓ No concerns on record for this student.
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div style={{ display: 'flex', gap: 8, marginTop: '1rem' }}>
                  <button className="hod-btn hod-btn-ghost hod-btn-sm" style={{ flex: 1 }} onClick={() => alert(`Parent summons generated for ${selected.name}`)}>
                    Summon Guardian
                  </button>
                  <button className="hod-btn hod-btn-outline hod-btn-sm" style={{ flex: 1 }} onClick={() => alert(`Counseling referral sent to ${selected.mentor}`)}>
                    Mentor Follow-up
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="hod-card hod-empty">
              <FaUserGraduate className="hod-empty-icon" />
              <p className="hod-empty-text">Select a student to view their academic dossier</p>
            </div>
          )}
        </div>
      </div>

      {/* CONCERN MODAL */}
      {modal && (
        <div className="modal show d-block" style={{ background: 'rgba(15,45,86,0.5)', backdropFilter: 'blur(3px)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Log Concern — {selected.name}</h5>
                <button className="btn-close" onClick={() => setModal(false)} />
              </div>
              <form onSubmit={submit}>
                <div className="modal-body">
                  <label className="form-label">Concern / Disciplinary Note</label>
                  <textarea className="form-control" rows={4} required placeholder="Describe the academic lapse or disciplinary concern..." value={concern} onChange={e => setConcern(e.target.value)} />
                  <div style={{ marginTop: '0.75rem', padding: '0.65rem 0.9rem', borderRadius: 8, background: '#FEF3C7', border: '1px solid rgba(217,119,6,0.2)', fontSize: '0.78rem', color: '#78350F' }}>
                    This note will be recorded in the student's dossier and notified to their mentor: <strong>{selected.mentor}</strong>.
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="hod-btn hod-btn-ghost" onClick={() => setModal(false)}>Cancel</button>
                  <button type="submit" className="hod-btn hod-btn-danger">Record Flag</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
