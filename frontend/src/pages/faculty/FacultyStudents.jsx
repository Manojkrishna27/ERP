import { useState } from 'react';
import { Search, Users, Eye } from 'lucide-react';
import { useFaculty } from '../../data/useFaculty';

export default function FacultyStudents() {
  const { students, subjects, attendanceHistory } = useFaculty();
  const [search, setSearch] = useState('');
  const [sectionFilter, setSectionFilter] = useState('ALL');
  const [subjectFilter, setSubjectFilter] = useState('ALL');
  const [selected, setSelected] = useState(null);

  const filtered = students.filter(st => {
    const q = search.toLowerCase();
    const matchesQ = st.name.toLowerCase().includes(q) || st.regNo.toLowerCase().includes(q);
    const matchesSec = sectionFilter === 'ALL' || st.section === sectionFilter;
    const matchesSubj = subjectFilter === 'ALL' || st.subjects.includes(subjectFilter);
    return matchesQ && matchesSec && matchesSubj;
  });

  return (
    <div className="fac-page">
      <div className="fac-welcome">
        <div>
          <span className="fac-eyebrow">TEACHING &amp; CLASSES</span>
          <h1>Assigned Student Lists</h1>
          <p>Students enrolled in your assigned classes and authorized advisee groups.</p>
        </div>
      </div>

      {/* Filters */}
      <div className="fac-card mb-3">
        <div className="fac-card-body d-flex flex-wrap gap-2">
          <div className="position-relative" style={{ flex: '1 1 240px', maxWidth: 320 }}>
            <Search size={15} style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: '#8793a8' }} />
            <input
              className="form-control"
              style={{ paddingLeft: 34 }}
              placeholder="Search register no. or student name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select className="form-select" style={{ width: 'auto' }} value={sectionFilter} onChange={(e) => setSectionFilter(e.target.value)}>
            <option value="ALL">All Sections</option>
            <option value="CSE-A">CSE-A</option>
            <option value="CSE-B">CSE-B</option>
          </select>
          <select className="form-select" style={{ width: 'auto' }} value={subjectFilter} onChange={(e) => setSubjectFilter(e.target.value)}>
            <option value="ALL">All Assigned Subjects</option>
            {subjects.map(s => (
              <option key={s.id} value={s.code}>{s.code} — {s.name}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="fac-card">
        <div className="fac-card-header">
          <span className="fac-card-title"><Users size={17} style={{ color: '#bd941d' }} /> Student Roster ({filtered.length})</span>
        </div>
        <div className="table-responsive">
          <table className="fac-table">
            <thead>
              <tr>
                <th>Reg No</th>
                <th>Student</th>
                <th>Year / Section</th>
                <th>Attendance</th>
                <th>CGPA</th>
                <th>Academic Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(st => (
                <tr key={st.id}>
                  <td style={{ fontWeight: 700, color: '#10264b' }}>{st.regNo}</td>
                  <td>
                    <div className="d-flex align-items-center gap-2">
                      <div className="fac-profile-avatar" style={{ width: 32, height: 32, fontSize: '11px' }}>
                        {st.name.split(' ').map(w => w[0]).join('').slice(0, 2)}
                      </div>
                      <div>
                        <div style={{ fontWeight: 600 }}>{st.name}</div>
                        <div style={{ fontSize: '11px', color: '#8290a6' }}>{st.department}</div>
                      </div>
                    </div>
                  </td>
                  <td>{st.year} · <span className="fac-badge fac-badge-navy">{st.section}</span></td>
                  <td style={{ fontWeight: 700, color: st.attendance < 75 ? '#c14c4c' : '#29935c' }}>
                    {st.attendance}% ({st.attendedClasses}/{st.totalClasses})
                  </td>
                  <td style={{ fontWeight: 700 }}>{st.cgpa}</td>
                  <td>
                    <span className={`fac-badge ${st.status === 'Good' ? 'fac-badge-green' : st.status === 'Borderline' ? 'fac-badge-amber' : 'fac-badge-red'}`}>
                      {st.status}
                    </span>
                  </td>
                  <td>
                    <button type="button" className="fac-btn fac-btn-outline fac-btn-sm" onClick={() => setSelected(st)}>
                      <Eye size={13} /> Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Student Detail Modal */}
      {selected && (
        <div className="modal show d-block" style={{ background: 'rgba(16,38,75,0.45)', backdropFilter: 'blur(2px)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">{selected.name} ({selected.regNo})</h5>
                <button type="button" className="btn-close" onClick={() => setSelected(null)} />
              </div>
              <div className="modal-body">
                <div className="row g-2 mb-3">
                  <div className="col-4">
                    <div className="p-2 rounded-3 text-center" style={{ background: '#f9fafc', border: '1px solid #e9edf4' }}>
                      <div style={{ fontSize: '18px', fontWeight: 700, color: '#10264b' }}>{selected.cgpa}</div>
                      <div style={{ fontSize: '11px', color: '#8290a6' }}>CGPA</div>
                    </div>
                  </div>
                  <div className="col-4">
                    <div className="p-2 rounded-3 text-center" style={{ background: '#f9fafc', border: '1px solid #e9edf4' }}>
                      <div style={{ fontSize: '18px', fontWeight: 700, color: selected.attendance < 75 ? '#c14c4c' : '#29935c' }}>{selected.attendance}%</div>
                      <div style={{ fontSize: '11px', color: '#8290a6' }}>Attendance</div>
                    </div>
                  </div>
                  <div className="col-4">
                    <div className="p-2 rounded-3 text-center" style={{ background: '#f9fafc', border: '1px solid #e9edf4' }}>
                      <div style={{ fontSize: '14px', fontWeight: 700, color: '#10264b' }}>{selected.section}</div>
                      <div style={{ fontSize: '11px', color: '#8290a6' }}>{selected.semester}</div>
                    </div>
                  </div>
                </div>
                <div style={{ fontSize: '12.5px', color: '#53627b' }}>
                  <div><strong>Subjects:</strong> {selected.subjects.join(', ')}</div>
                  <div><strong>Email:</strong> {selected.email}</div>
                  <div><strong>Recent Class Sessions:</strong> {attendanceHistory.filter(a => a.section === selected.section).length} logged</div>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="fac-btn fac-btn-primary" onClick={() => setSelected(null)}>Close</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
