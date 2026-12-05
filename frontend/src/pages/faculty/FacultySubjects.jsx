import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Search, ArrowRight, Users, Clock } from 'lucide-react';
import { useFaculty } from '../../data/useFaculty';

export default function FacultySubjects() {
  const { subjects, academicYear, selectedSemester } = useFaculty();
  const [search, setSearch] = useState('');
  const [semFilter, setSemFilter] = useState(selectedSemester === 'ALL' ? 'ALL' : selectedSemester);
  const [sectionFilter, setSectionFilter] = useState('ALL');
  const [ayFilter, setAyFilter] = useState(academicYear);

  const filtered = subjects.filter(s => {
    const q = search.toLowerCase();
    const matchesSearch = s.name.toLowerCase().includes(q) || s.code.toLowerCase().includes(q);
    const matchesSem = semFilter === 'ALL' || s.semester === semFilter;
    const matchesSection = sectionFilter === 'ALL' || s.sections.includes(sectionFilter);
    const matchesAy = ayFilter === 'ALL' || s.academicYear === ayFilter;
    return matchesSearch && matchesSem && matchesSection && matchesAy;
  });

  return (
    <div className="fac-page">
      <div className="fac-welcome">
        <div>
          <span className="fac-eyebrow">TEACHING &amp; CLASSES</span>
          <h1>My Assigned Subjects</h1>
          <p>Subjects, sections, credits, workload, and syllabus progress for your teaching load.</p>
        </div>
      </div>

      {/* Filters */}
      <div className="fac-card mb-3">
        <div className="fac-card-body d-flex flex-wrap gap-2 align-items-center">
          <div className="position-relative" style={{ flex: '1 1 220px', maxWidth: 320 }}>
            <Search size={15} style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: '#8793a8' }} />
            <input
              className="form-control"
              style={{ paddingLeft: 34 }}
              placeholder="Search subject code or title..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select className="form-select" style={{ width: 'auto' }} value={ayFilter} onChange={(e) => setAyFilter(e.target.value)}>
            <option value="ALL">All Academic Years</option>
            <option value="2026 - 2027">2026 - 2027</option>
            <option value="2025 - 2026">2025 - 2026</option>
          </select>
          <select className="form-select" style={{ width: 'auto' }} value={semFilter} onChange={(e) => setSemFilter(e.target.value)}>
            <option value="ALL">All Semesters</option>
            <option value="Sem 4">Sem 4</option>
            <option value="Sem 6">Sem 6</option>
          </select>
          <select className="form-select" style={{ width: 'auto' }} value={sectionFilter} onChange={(e) => setSectionFilter(e.target.value)}>
            <option value="ALL">All Sections</option>
            <option value="CSE-A">CSE-A</option>
            <option value="CSE-B">CSE-B</option>
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="fac-card">
          <div className="fac-card-body text-center py-5 text-muted">
            No assigned subjects match the selected filters.
          </div>
        </div>
      ) : (
        <div className="row g-3">
          {filtered.map((subj) => (
            <div className="col-12 col-md-6 col-xl-4" key={subj.id}>
              <div className="fac-card mb-0 h-100 d-flex flex-column">
                <div className="fac-card-header">
                  <div>
                    <span className="fac-badge fac-badge-gold">{subj.code}</span>
                    <span className="fac-badge fac-badge-gray ms-2">{subj.type}</span>
                  </div>
                  <span style={{ fontSize: '11px', fontWeight: 700, color: '#8290a6' }}>{subj.credits} Credits</span>
                </div>
                <div className="fac-card-body flex-grow-1 d-flex flex-column">
                  <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#10264b', marginBottom: 6 }}>{subj.name}</h3>
                  <div style={{ fontSize: '12px', color: '#8290a6', marginBottom: 14 }}>
                    {subj.year} · {subj.semester} · AY {subj.academicYear}
                  </div>

                  <div className="d-flex flex-wrap gap-2 mb-3">
                    {subj.sections.map(sec => (
                      <span key={sec} className="fac-badge fac-badge-navy">{sec}</span>
                    ))}
                  </div>

                  <div className="d-flex justify-content-between mb-3" style={{ fontSize: '12px', color: '#53627b' }}>
                    <span className="d-flex align-items-center gap-1"><Users size={14} /> {subj.enrolledStudents} Students</span>
                    <span className="d-flex align-items-center gap-1"><Clock size={14} /> {subj.weeklyHours} hrs/week</span>
                  </div>

                  <div className="mb-3 mt-auto">
                    <div className="d-flex justify-content-between" style={{ fontSize: '11.5px', marginBottom: 5 }}>
                      <span style={{ color: '#53627b', fontWeight: 600 }}>Syllabus Coverage</span>
                      <span style={{ color: '#10264b', fontWeight: 700 }}>{subj.coverage}%</span>
                    </div>
                    <div style={{ height: 7, background: '#edf0f5', borderRadius: 999, overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${subj.coverage}%`, background: '#f5c842', borderRadius: 999 }} />
                    </div>
                  </div>

                  <Link to={`/faculty/subjects/${subj.id}`} className="fac-btn fac-btn-primary w-100">
                    <BookOpen size={15} /> Open Subject Workspace <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
