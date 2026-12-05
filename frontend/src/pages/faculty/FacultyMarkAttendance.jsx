import { useState, useMemo } from 'react';
import { CheckSquare, Info, CheckCircle2 } from 'lucide-react';
import { useFaculty } from '../../data/useFaculty';

export default function FacultyMarkAttendance() {
  const { subjects, students, submitAttendance } = useFaculty();
  const [subjectCode, setSubjectCode] = useState(subjects[0]?.code || 'CS601');
  const [section, setSection] = useState('CSE-A');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [statuses, setStatuses] = useState({});
  const [reviewing, setReviewing] = useState(false);

  const classStudents = useMemo(
    () => students.filter(s => s.subjects.includes(subjectCode) && s.section === section),
    [students, subjectCode, section]
  );

  const getStatus = (regNo) => statuses[regNo] || 'Present';

  const presentCount = classStudents.filter(s => getStatus(s.regNo) === 'Present' || getStatus(s.regNo) === 'On-Duty').length;
  const absentCount = classStudents.length - presentCount;
  const pct = classStudents.length ? Math.round((presentCount / classStudents.length) * 100) : 0;

  const markAll = (val) => {
    const next = {};
    classStudents.forEach(s => { next[s.regNo] = val; });
    setStatuses(prev => ({ ...prev, ...next }));
  };

  const handleConfirmSubmit = () => {
    const ok = submitAttendance({
      date,
      subjectCode,
      className: section === 'CSE-A' && subjectCode === 'CS402' ? 'II Year CSE' : 'III Year CSE',
      section,
      total: classStudents.length,
      present: presentCount,
      absent: absentCount,
    });
    if (ok) setReviewing(false);
  };

  return (
    <div className="fac-page">
      <div className="fac-welcome">
        <div>
          <span className="fac-eyebrow">ATTENDANCE MANAGEMENT</span>
          <h1>Mark Attendance</h1>
          <p>Select subject, section, and date to mark student attendance (frontend simulation).</p>
        </div>
      </div>

      <div className="p-3 rounded-3 mb-3 d-flex align-items-center gap-2" style={{ background: '#fff8e7', border: '1px solid #f5c842', fontSize: '12.5px', color: '#9b761e' }}>
        <Info size={16} style={{ flexShrink: 0 }} />
        <span>Frontend Simulation: Submitting attendance updates local Attendance History and prevents duplicate entries for the same date, subject, and section.</span>
      </div>

      {/* Selector Bar */}
      <div className="fac-card mb-3">
        <div className="fac-card-body row g-3 align-items-end">
          <div className="col-12 col-md-4">
            <label className="form-label">Subject</label>
            <select className="form-select" value={subjectCode} onChange={(e) => setSubjectCode(e.target.value)}>
              {subjects.map(s => <option key={s.id} value={s.code}>{s.code} — {s.name}</option>)}
            </select>
          </div>
          <div className="col-6 col-md-3">
            <label className="form-label">Section</label>
            <select className="form-select" value={section} onChange={(e) => setSection(e.target.value)}>
              <option value="CSE-A">CSE-A</option>
              <option value="CSE-B">CSE-B</option>
            </select>
          </div>
          <div className="col-6 col-md-3">
            <label className="form-label">Date</label>
            <input type="date" className="form-control" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
          <div className="col-12 col-md-2 d-flex gap-2">
            <button type="button" className="fac-btn fac-btn-outline fac-btn-sm flex-fill" onClick={() => markAll('Present')}>All Present</button>
          </div>
        </div>
      </div>

      {/* Live Summary */}
      <div className="fac-stats-grid-4">
        <div className="fac-kpi-card"><div className="fac-kpi-icon blue"><CheckSquare size={20} /></div><div><p>TOTAL STUDENTS</p><h2>{classStudents.length}</h2><span>Loaded in section</span></div></div>
        <div className="fac-kpi-card"><div className="fac-kpi-icon green"><CheckCircle2 size={20} /></div><div><p>PRESENT / OD</p><h2>{presentCount}</h2><span>Marked present</span></div></div>
        <div className="fac-kpi-card"><div className="fac-kpi-icon red"><CheckSquare size={20} /></div><div><p>ABSENT</p><h2>{absentCount}</h2><span>Marked absent</span></div></div>
        <div className="fac-kpi-card"><div className="fac-kpi-icon gold"><CheckSquare size={20} /></div><div><p>ATTENDANCE %</p><h2>{pct}%</h2><span>Session summary</span></div></div>
      </div>

      {/* Roster */}
      <div className="fac-card">
        <div className="fac-card-header">
          <span className="fac-card-title">Student Attendance Sheet — {subjectCode} ({section})</span>
          <button
            type="button"
            className="fac-btn fac-btn-primary"
            disabled={classStudents.length === 0}
            onClick={() => setReviewing(true)}
          >
            Review &amp; Submit Attendance
          </button>
        </div>
        {classStudents.length === 0 ? (
          <div className="fac-card-body text-center py-5 text-muted">
            No students mapped to {subjectCode} ({section}) in mock dataset. Try CSE-A.
          </div>
        ) : (
          <div className="table-responsive">
            <table className="fac-table">
              <thead>
                <tr><th>Reg No</th><th>Student Name</th><th>Overall %</th><th>Attendance Status</th></tr>
              </thead>
              <tbody>
                {classStudents.map(st => {
                  const current = getStatus(st.regNo);
                  return (
                    <tr key={st.id}>
                      <td style={{ fontWeight: 700 }}>{st.regNo}</td>
                      <td>{st.name}</td>
                      <td style={{ color: st.attendance < 75 ? '#c14c4c' : '#29935c', fontWeight: 700 }}>{st.attendance}%</td>
                      <td>
                        <div className="d-flex flex-wrap gap-2">
                          {['Present', 'Absent', 'On-Duty'].map(opt => (
                            <button
                              key={opt}
                              type="button"
                              className={`fac-btn fac-btn-sm ${
                                current === opt
                                  ? opt === 'Absent'
                                    ? 'fac-btn-danger'
                                    : opt === 'Present'
                                    ? 'fac-btn-success'
                                    : 'fac-btn-primary'
                                  : 'fac-btn-outline'
                              }`}
                              onClick={() => setStatuses(prev => ({ ...prev, [st.regNo]: opt }))}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {reviewing && (
        <div className="modal show d-block" style={{ background: 'rgba(16,38,75,0.45)', backdropFilter: 'blur(2px)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Review Attendance Submission</h5>
                <button type="button" className="btn-close" onClick={() => setReviewing(false)} />
              </div>
              <div className="modal-body">
                <p style={{ fontSize: '13px', color: '#53627b' }}>
                  Confirm simulated attendance submission for <strong>{subjectCode} ({section})</strong> on <strong>{date}</strong>:
                </p>
                <div className="p-3 rounded-3" style={{ background: '#f9fafc', border: '1px solid #e9edf4', fontSize: '13px' }}>
                  <div>Total Students: <strong>{classStudents.length}</strong></div>
                  <div style={{ color: '#29935c' }}>Present / OD: <strong>{presentCount}</strong></div>
                  <div style={{ color: '#c14c4c' }}>Absent: <strong>{absentCount}</strong></div>
                  <div>Session Attendance: <strong>{pct}%</strong></div>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="fac-btn fac-btn-outline" onClick={() => setReviewing(false)}>Back</button>
                <button type="button" className="fac-btn fac-btn-primary" onClick={handleConfirmSubmit}>Confirm Submit</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
