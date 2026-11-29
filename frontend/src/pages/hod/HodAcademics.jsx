import React, { useState } from 'react';
import {
  FaBookOpen, FaCheckCircle, FaPlus, FaSearch, FaCode, FaTimesCircle
} from 'react-icons/fa';
import { useHod } from '../../data/HodContext';

const statusColor = {
  'Completed':   { bg: '#DCFCE7', color: '#16A34A' },
  'In Progress': { bg: '#FEF3C7', color: '#D97706' },
  'Pending':     { bg: '#F1F5F9', color: '#64748B' },
};

const courseStatusColor = {
  'On Track':        { bg: '#DCFCE7', color: '#16A34A' },
  'Ahead':           { bg: '#CCFBF1', color: '#0D9488' },
  'Behind Schedule': { bg: '#FEF3C7', color: '#D97706' },
  'Lagging':         { bg: '#FEE2E2', color: '#DC2626' },
};

export default function HodAcademics() {
  const { courses, timetableConflicts, updateCourseSyllabus, resolveConflict, addCourse } = useHod();
  const [tab, setTab] = useState('courses');
  const [selectedCourse, setSelectedCourse] = useState(courses[0]);
  const [filterSem, setFilterSem] = useState('ALL');
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ id: '', name: '', sem: 'Semester 6', type: 'Core', credits: 3, faculty: '' });

  const filtered = courses.filter(c => {
    const semOk = filterSem === 'ALL' || c.sem.includes(filterSem);
    const q = search.toLowerCase();
    return semOk && (c.name.toLowerCase().includes(q) || c.id.toLowerCase().includes(q));
  });

  const submit = e => {
    e.preventDefault();
    if (!form.id || !form.name) return;
    addCourse({ ...form, sections: ['CSE-A'], coverage: 0, targetCoverage: 50, status: 'On Track', planSubmitted: true, planApproved: true, syllabusUnits: Array.from({ length: 5 }, (_, i) => ({ unit: i+1, title: `Unit ${i+1}`, status: 'Pending', lecturesTaken: 0, planned: 8 })) });
    setShowModal(false); setForm({ id: '', name: '', sem: 'Semester 6', type: 'Core', credits: 3, faculty: '' });
  };

  const tabs = [
    { id: 'courses',     label: 'Courses & Electives' },
    { id: 'syllabus',    label: 'Syllabus Audit' },
    { id: 'conflicts',   label: `Timetable Conflicts (${timetableConflicts.filter(c=>c.status==='Unresolved').length})` },
    { id: 'assessments', label: 'Exams & Results' },
  ];

  return (
    <div>
      {/* TAB BAR + ACTION */}
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div style={{ display: 'flex', gap: 4, background: 'white', padding: 4, borderRadius: 10, border: '1px solid #E2E8F0' }}>
          {tabs.map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              style={{
                padding: '0.42rem 0.95rem', border: 'none', borderRadius: 8,
                fontSize: '0.84rem', fontWeight: tab === t.id ? 700 : 500, cursor: 'pointer',
                background: tab === t.id ? '#ffc817' : 'transparent',
                color: tab === t.id ? '#10234a' : '#64748B',
                transition: 'all 0.15s',
                boxShadow: tab === t.id ? '0 2px 8px rgba(255,200,23,0.35)' : 'none'
              }}
            >{t.label}</button>
          ))}
        </div>
        {tab === 'courses' && (
          <button
            className="hod-btn hod-btn-primary"
            onClick={() => setShowModal(true)}
          >
            <FaPlus /> Add Course
          </button>
        )}
      </div>

      {/* COURSES TAB */}
      {tab === 'courses' && (
        <div>
          {/* Filter row */}
          <div className="d-flex flex-wrap gap-2 mb-3">
            <div style={{ position: 'relative', flex: '1 1 240px', maxWidth: 320 }}>
              <FaSearch style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: '#94A3B8', fontSize: '0.78rem' }} />
              <input
                className="form-control"
                style={{ paddingLeft: 32, fontSize: '0.84rem' }}
                placeholder="Search course code or title..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
            <select className="form-select" style={{ width: 'auto', flex: '0 0 auto', fontSize: '0.84rem' }} value={filterSem} onChange={e => setFilterSem(e.target.value)}>
              <option value="ALL">All Semesters</option>
              <option value="4">Semester 4</option>
              <option value="6">Semester 6</option>
              <option value="8">Semester 8</option>
            </select>
          </div>

          <div className="hod-card mb-0">
            <div className="hod-card-header">
              <span className="hod-card-title"><FaBookOpen style={{ color: '#dcae18' }} /> Department Curricular Offerings</span>
              <span className="hod-badge hod-badge-gray">{filtered.length} courses</span>
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table className="table mb-0" style={{ fontSize: '0.84rem' }}>
                <thead>
                  <tr style={{ background: '#F8FAFC', borderBottom: '1px solid #E2E8F0' }}>
                    {['Code & Title', 'Semester · Type', 'Faculty', 'Sections', 'Coverage vs Target', 'Status', ''].map(h => (
                      <th key={h} style={{ padding: '0.65rem 1rem', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.4px', color: '#64748B', fontWeight: 600, whiteSpace: 'nowrap' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((c, i) => {
                    const cs = courseStatusColor[c.status] || courseStatusColor['On Track'];
                    const diff = c.coverage - c.targetCoverage;
                    const barColor = diff < -5 ? '#DC2626' : diff < 0 ? '#D97706' : '#16A34A';
                    return (
                      <tr key={c.id} style={{ borderBottom: i < filtered.length - 1 ? '1px solid #F1F5F9' : 'none' }}>
                        <td style={{ padding: '0.9rem 1rem' }}>
                          <div style={{ fontWeight: 700, color: '#594400', fontSize: '0.78rem', letterSpacing: '0.3px' }}>{c.id}</div>
                          <div style={{ fontWeight: 600, color: '#1E293B', fontSize: '0.84rem', marginTop: 2 }}>{c.name}</div>
                        </td>
                        <td style={{ padding: '0.9rem 1rem' }}>
                          <div style={{ fontSize: '0.78rem', color: '#475569' }}>{c.sem}</div>
                          <span style={{ fontSize: '0.68rem', background: c.type.includes('Elective') ? '#EDE9FE' : '#F1F5F9', color: c.type.includes('Elective') ? '#7C3AED' : '#475569', padding: '1px 7px', borderRadius: 4, fontWeight: 600, marginTop: 3, display: 'inline-block' }}>{c.type}</span>
                        </td>
                        <td style={{ padding: '0.9rem 1rem', fontSize: '0.82rem', color: '#334155' }}>{c.faculty}</td>
                        <td style={{ padding: '0.9rem 1rem' }}>
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
                            {c.sections.map(s => (
                              <span key={s} style={{ fontSize: '0.68rem', background: '#fff3b8', color: '#594400', border: '1px solid #f6d96b', padding: '1px 6px', borderRadius: 4, fontWeight: 700 }}>{s}</span>
                            ))}
                          </div>
                        </td>
                        <td style={{ padding: '0.9rem 1rem', minWidth: 160 }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', marginBottom: 5 }}>
                            <span style={{ fontWeight: 700, color: barColor }}>{c.coverage}%</span>
                            <span style={{ color: '#94A3B8' }}>target {c.targetCoverage}%</span>
                          </div>
                          <div style={{ height: 6, background: '#F1F5F9', borderRadius: 999, overflow: 'hidden' }}>
                            <div style={{ height: '100%', width: `${c.coverage}%`, background: barColor, borderRadius: 999, transition: 'width 0.4s' }} />
                          </div>
                        </td>
                        <td style={{ padding: '0.9rem 1rem' }}>
                          <span style={{ fontSize: '0.72rem', fontWeight: 600, padding: '3px 10px', borderRadius: 999, background: cs.bg, color: cs.color }}>{c.status}</span>
                        </td>
                        <td style={{ padding: '0.9rem 1rem', textAlign: 'right' }}>
                          <button
                            className="hod-btn hod-btn-ghost hod-btn-sm"
                            onClick={() => { setSelectedCourse(c); setTab('syllabus'); }}
                          >Inspect</button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SYLLABUS AUDIT TAB */}
      {tab === 'syllabus' && selectedCourse && (
        <div className="row g-3">
          <div className="col-12 col-lg-4">
            <div className="hod-card mb-0">
              <div className="hod-card-header">
                <span className="hod-card-title">Select Course</span>
              </div>
              {courses.map(c => (
                <div
                  key={c.id}
                  onClick={() => setSelectedCourse(c)}
                  style={{
                    padding: '0.85rem 1.25rem',
                    cursor: 'pointer',
                    borderBottom: '1px solid #F1F5F9',
                    background: selectedCourse.id === c.id ? '#ffc817' : 'transparent',
                    transition: 'background 0.15s'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontWeight: 700, fontSize: '0.84rem', color: selectedCourse.id === c.id ? '#10234a' : '#1E293B' }}>
                      {c.id}: {c.name}
                    </span>
                    <span style={{ fontSize: '0.72rem', fontWeight: 700, color: selectedCourse.id === c.id ? '#594400' : '#64748B' }}>{c.coverage}%</span>
                  </div>
                  <div style={{ fontSize: '0.72rem', color: selectedCourse.id === c.id ? '#594400' : '#64748B', marginTop: 2 }}>{c.faculty}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="col-12 col-lg-8">
            <div className="hod-card mb-0">
              <div className="hod-card-header">
                <div>
                  <span className="hod-card-title">{selectedCourse.id}: {selectedCourse.name}</span>
                  <div style={{ fontSize: '0.74rem', color: '#64748B', marginTop: 3, fontWeight: 400 }}>
                    {selectedCourse.faculty} · Coverage: <strong style={{ color: '#594400' }}>{selectedCourse.coverage}%</strong>
                  </div>
                </div>
                <span className="hod-badge hod-badge-gold">HOD Certified</span>
              </div>
              <div className="hod-card-body" style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                {selectedCourse.syllabusUnits.map(u => {
                  const sc = statusColor[u.status] || statusColor['Pending'];
                  return (
                    <div
                      key={u.unit}
                      style={{
                        padding: '0.9rem 1rem',
                        borderRadius: 10,
                        border: '1px solid #E2E8F0',
                        background: '#FAFCFF',
                        display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 8
                      }}
                    >
                      <div>
                        <div style={{ fontWeight: 600, color: '#1E293B', fontSize: '0.84rem' }}>Unit {u.unit}: {u.title}</div>
                        <div style={{ fontSize: '0.72rem', color: '#64748B', marginTop: 3 }}>
                          {u.lecturesTaken} of {u.planned} lectures completed
                        </div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span style={{ fontSize: '0.72rem', fontWeight: 600, padding: '3px 10px', borderRadius: 999, background: sc.bg, color: sc.color }}>{u.status}</span>
                        {u.status !== 'Completed' && (
                          <button
                            className="hod-btn hod-btn-success hod-btn-sm"
                            onClick={() => updateCourseSyllabus(selectedCourse.id, u.unit, 'Completed')}
                          >
                            <FaCheckCircle style={{ fontSize: '0.68rem' }} /> Done
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CONFLICTS TAB */}
      {tab === 'conflicts' && (
        <div className="hod-card">
          <div className="hod-card-header">
            <span className="hod-card-title">Timetable Conflict Radar</span>
            <span className="hod-badge hod-badge-red">Auto-Detected</span>
          </div>
          <div className="hod-card-body" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {timetableConflicts.map(conf => (
              <div
                key={conf.id}
                style={{
                  padding: '1rem 1.1rem',
                  borderRadius: 10,
                  border: conf.status === 'Unresolved' ? '1px solid #FEE2E2' : '1px solid #DCFCE7',
                  background: conf.status === 'Unresolved' ? '#FFF7F7' : '#F7FFF7',
                  borderLeft: `4px solid ${conf.status === 'Unresolved' ? '#DC2626' : '#16A34A'}`
                }}
              >
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <span className="hod-badge hod-badge-gray">{conf.day} · {conf.slot}</span>
                    <span className="hod-badge hod-badge-gray">{conf.room}</span>
                  </div>
                  <span className={`hod-badge ${conf.status === 'Unresolved' ? 'hod-badge-red' : 'hod-badge-green'}`}>
                    {conf.status}
                  </span>
                </div>
                <div style={{ fontWeight: 600, color: '#1E293B', fontSize: '0.84rem', marginBottom: 8 }}>{conf.desc}</div>
                {conf.status === 'Unresolved' ? (
                  <button className="hod-btn hod-btn-danger hod-btn-sm" onClick={() => resolveConflict(conf.id)}>
                    Resolve Conflict
                  </button>
                ) : (
                  <span style={{ fontSize: '0.78rem', color: '#16A34A', fontWeight: 600 }}>
                    <FaCheckCircle style={{ marginRight: 4 }} /> Resolved by HOD Office
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ASSESSMENTS TAB */}
      {tab === 'assessments' && (
        <div className="row g-3">
          <div className="col-12 col-lg-6">
            <div className="hod-card mb-0">
              <div className="hod-card-header">
                <span className="hod-card-title">Cycle Test 2 · Question Paper Submissions</span>
              </div>
              <div style={{ overflowX: 'auto' }}>
                <table className="table mb-0" style={{ fontSize: '0.84rem' }}>
                  <thead><tr style={{ background: '#F8FAFC', borderBottom: '1px solid #E2E8F0' }}>
                    {['Date & Session','Subject','QP Status'].map(h=><th key={h} style={{ padding: '0.65rem 1rem', fontSize: '0.72rem', textTransform: 'uppercase', color: '#64748B', fontWeight: 600 }}>{h}</th>)}
                  </tr></thead>
                  <tbody>
                    {[
                      { date: 'Dec 08 (FN)', sub: 'CS601 Distributed Systems', status: 'received' },
                      { date: 'Dec 09 (FN)', sub: 'CS402 Algorithms', status: 'pending' },
                      { date: 'Dec 10 (AN)', sub: 'CS608 Cloud Computing', status: 'received' },
                      { date: 'Dec 11 (FN)', sub: 'CS404 Operating Systems', status: 'missing' },
                    ].map((r,i) => (
                      <tr key={i} style={{ borderBottom: '1px solid #F1F5F9' }}>
                        <td style={{ padding: '0.85rem 1rem', fontWeight: 600, color: '#334155', fontSize: '0.82rem' }}>{r.date}</td>
                        <td style={{ padding: '0.85rem 1rem', color: '#475569' }}>{r.sub}</td>
                        <td style={{ padding: '0.85rem 1rem' }}>
                          {r.status === 'received' && <span className="hod-badge hod-badge-green">Received (2 Sets)</span>}
                          {r.status === 'pending' && <span className="hod-badge hod-badge-amber">Pending Approval</span>}
                          {r.status === 'missing' && <span className="hod-badge hod-badge-red">Not Submitted</span>}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <div className="col-12 col-lg-6">
            <div className="hod-card mb-0">
              <div className="hod-card-header">
                <span className="hod-card-title">CT-1 Department Pass Analysis</span>
              </div>
              <div className="hod-card-body">
                <div style={{ padding: '1rem', borderRadius: 10, background: '#fff3b8', border: '1px solid #f6d96b', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <div>
                    <div style={{ fontSize: '0.78rem', fontWeight: 600, color: '#594400', textTransform: 'uppercase', letterSpacing: '0.4px' }}>Overall Pass Rate</div>
                    <div style={{ fontSize: '0.74rem', color: '#594400', marginTop: 2 }}>Target: 85% for Autonomous Accreditation</div>
                  </div>
                  <div style={{ fontSize: '2rem', fontWeight: 800, color: '#10234a', letterSpacing: '-1px' }}>81.6%</div>
                </div>
                {[
                  { sub: 'CS608: Cloud Computing', pct: 92, ok: true },
                  { sub: 'CS601: Distributed Systems', pct: 86, ok: true },
                  { sub: 'CS402: Algorithms', pct: 72, ok: false },
                  { sub: 'CS404: Operating Systems', pct: 68, ok: false },
                ].map((r, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.6rem 0', borderBottom: i < 3 ? '1px solid #F1F5F9' : 'none' }}>
                    <span style={{ fontSize: '0.84rem', color: '#334155' }}>{r.sub}</span>
                    <span className={`hod-badge ${r.ok ? 'hod-badge-green' : 'hod-badge-red'}`}>{r.pct}% Pass</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL */}
      {showModal && (
        <div className="modal show d-block" style={{ background: 'rgba(15,45,86,0.5)', backdropFilter: 'blur(3px)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Add Department Course</h5>
                <button className="btn-close" onClick={() => setShowModal(false)} />
              </div>
              <form onSubmit={submit}>
                <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                  {[
                    { label: 'Course Code', key: 'id', placeholder: 'e.g. CS609' },
                    { label: 'Course Title', key: 'name', placeholder: 'e.g. Natural Language Processing' },
                    { label: 'Faculty', key: 'faculty', placeholder: 'e.g. Dr. A. Meenakshi' },
                  ].map(f => (
                    <div key={f.key}>
                      <label className="form-label">{f.label}</label>
                      <input className="form-control" placeholder={f.placeholder} required value={form[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })} />
                    </div>
                  ))}
                  <div className="row g-2">
                    <div className="col-6">
                      <label className="form-label">Semester</label>
                      <select className="form-select" value={form.sem} onChange={e => setForm({ ...form, sem: e.target.value })}>
                        <option>Semester 4</option><option>Semester 6</option><option>Semester 8</option>
                      </select>
                    </div>
                    <div className="col-6">
                      <label className="form-label">Type</label>
                      <select className="form-select" value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
                        <option>Core</option><option>Professional Elective</option><option>Open Elective</option><option>Laboratory</option>
                      </select>
                    </div>
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="hod-btn hod-btn-ghost" onClick={() => setShowModal(false)}>Cancel</button>
                  <button type="submit" className="hod-btn hod-btn-primary">Create Course</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
