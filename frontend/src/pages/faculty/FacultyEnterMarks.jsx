import { useState, useMemo } from 'react';
import { PenTool, Search, Info } from 'lucide-react';
import { useFaculty } from '../../data/useFaculty';

export default function FacultyEnterMarks() {
  const { assessments, marksEntries, saveMarks, notifyToast } = useFaculty();
  const [selectedAsmId, setSelectedAsmId] = useState(assessments[1]?.id || assessments[0]?.id);
  const [search, setSearch] = useState('');
  const [localEdits, setLocalEdits] = useState({});

  const currentAsm = assessments.find(a => a.id === selectedAsmId) || assessments[0];

  const rows = useMemo(() => {
    return marksEntries
      .filter(m => m.assessmentId === selectedAsmId)
      .map(m => ({ ...m, ...(localEdits[m.id] || {}) }));
  }, [marksEntries, selectedAsmId, localEdits]);

  const filtered = rows.filter(r =>
    r.name.toLowerCase().includes(search.toLowerCase()) || r.regNo.toLowerCase().includes(search.toLowerCase())
  );

  const computeGrade = (obt, max) => {
    if (obt === '' || obt === null || obt === undefined) return '-';
    const pct = (Number(obt) / max) * 100;
    if (pct >= 90) return 'O';
    if (pct >= 80) return 'A+';
    if (pct >= 70) return 'A';
    if (pct >= 60) return 'B+';
    if (pct >= 50) return 'B';
    return 'RA';
  };

  const handleMarkChange = (id, value) => {
    if (value !== '' && (Number(value) < 0 || Number(value) > currentAsm.maxMarks)) {
      notifyToast(`Marks must be between 0 and ${currentAsm.maxMarks}.`, 'warning');
      return;
    }
    setLocalEdits(prev => ({
      ...prev,
      [id]: { ...(prev[id] || {}), obtained: value === '' ? '' : Number(value) },
    }));
  };

  const handleRemarkChange = (id, remarks) => {
    setLocalEdits(prev => ({
      ...prev,
      [id]: { ...(prev[id] || {}), remarks },
    }));
  };

  return (
    <div className="fac-page">
      <div className="fac-welcome">
        <div>
          <span className="fac-eyebrow">ASSESSMENT &amp; RESULTS</span>
          <h1>Enter &amp; Review Marks</h1>
          <p>Enter student marks, validate ranges, save drafts, and submit for HOD review.</p>
        </div>
      </div>

      <div className="p-3 rounded-3 mb-3 d-flex align-items-center gap-2" style={{ background: '#fff8e7', border: '1px solid #f5c842', fontSize: '12.5px', color: '#9b761e' }}>
        <Info size={16} style={{ flexShrink: 0 }} />
        <span>Simulated Workflow: Submitting marks updates local assessment status to &quot;Submitted to HOD&quot; without modifying backend records.</span>
      </div>

      <div className="fac-card mb-3">
        <div className="fac-card-body row g-3 align-items-end">
          <div className="col-12 col-md-5">
            <label className="form-label">Select Assessment</label>
            <select className="form-select" value={selectedAsmId} onChange={(e) => { setSelectedAsmId(e.target.value); setLocalEdits({}); }}>
              {assessments.map(a => (
                <option key={a.id} value={a.id}>{a.title} ({a.subjectCode} · {a.section}) — [{a.marksStatus}]</option>
              ))}
            </select>
          </div>
          <div className="col-12 col-md-4 position-relative">
            <label className="form-label">Search Student</label>
            <div className="position-relative">
              <Search size={14} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: '#8793a8' }} />
              <input className="form-control" style={{ paddingLeft: 32 }} placeholder="Reg no or name..." value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
          </div>
          <div className="col-12 col-md-3 d-flex gap-2">
            <button type="button" className="fac-btn fac-btn-outline flex-fill" onClick={() => saveMarks(selectedAsmId, rows, false)}>
              Save Draft
            </button>
            <button type="button" className="fac-btn fac-btn-primary flex-fill" onClick={() => saveMarks(selectedAsmId, rows, true)}>
              Submit to HOD
            </button>
          </div>
        </div>
      </div>

      <div className="fac-card">
        <div className="fac-card-header">
          <span className="fac-card-title"><PenTool size={17} style={{ color: '#bd941d' }} /> {currentAsm?.title} — Marks Sheet</span>
          <span className="fac-badge fac-badge-navy">{currentAsm?.marksStatus}</span>
        </div>
        {filtered.length === 0 ? (
          <div className="fac-card-body text-center py-5 text-muted">
            No marks rows pre-loaded for this assessment in mock dataset. Try CIA-1 or CIA-2.
          </div>
        ) : (
          <div className="table-responsive">
            <table className="fac-table">
              <thead>
                <tr><th>Reg No</th><th>Student Name</th><th>Max Marks</th><th>Obtained Marks</th><th>Grade</th><th>Remarks</th></tr>
              </thead>
              <tbody>
                {filtered.map(r => (
                  <tr key={r.id}>
                    <td style={{ fontWeight: 700 }}>{r.regNo}</td>
                    <td>{r.name}</td>
                    <td>{currentAsm.maxMarks}</td>
                    <td style={{ width: 140 }}>
                      <input
                        type="number"
                        className="form-control form-control-sm"
                        min={0}
                        max={currentAsm.maxMarks}
                        value={r.obtained}
                        onChange={(e) => handleMarkChange(r.id, e.target.value)}
                      />
                    </td>
                    <td><span className="fac-badge fac-badge-gold">{computeGrade(r.obtained, currentAsm.maxMarks)}</span></td>
                    <td>
                      <input
                        className="form-control form-control-sm"
                        placeholder="Optional remark"
                        value={r.remarks || ''}
                        onChange={(e) => handleRemarkChange(r.id, e.target.value)}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
