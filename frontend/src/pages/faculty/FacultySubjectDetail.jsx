import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, BookOpen, CheckCircle2 } from 'lucide-react';
import { useFaculty } from '../../data/useFaculty';

const detailTabs = [
  { id: 'overview', label: 'Overview' },
  { id: 'students', label: 'Students' },
  { id: 'attendance', label: 'Attendance' },
  { id: 'materials', label: 'Study Materials' },
  { id: 'assignments', label: 'Assignments' },
  { id: 'assessments', label: 'Assessments' },
  { id: 'lesson', label: 'Lesson Progress' },
  { id: 'reports', label: 'Reports' },
];

export default function FacultySubjectDetail() {
  const { subjectId } = useParams();
  const {
    subjects,
    students,
    attendanceHistory,
    materials,
    assignments,
    assessments,
    updateLessonUnit,
    notifyToast,
  } = useFaculty();

  const [tab, setTab] = useState('overview');

  const subject = subjects.find(s => s.id === subjectId) || subjects[0];
  const subjStudents = students.filter(st => st.subjects.includes(subject.code));
  const subjAttendance = attendanceHistory.filter(a => a.subjectCode === subject.code);
  const subjMaterials = materials.filter(m => m.subjectCode === subject.code);
  const subjAssignments = assignments.filter(a => a.subjectCode === subject.code);
  const subjAssessments = assessments.filter(a => a.subjectCode === subject.code);

  return (
    <div className="fac-page">
      <div className="fac-welcome">
        <div>
          <Link to="/faculty/subjects" className="text-decoration-none d-inline-flex align-items-center gap-1 mb-2" style={{ fontSize: '12px', fontWeight: 700, color: '#9b761e' }}>
            <ArrowLeft size={14} /> Back to My Subjects
          </Link>
          <h1>{subject.code}: {subject.name}</h1>
          <p>{subject.year} · {subject.semester} · Sections: {subject.sections.join(', ')} · {subject.credits} Credits</p>
        </div>
        <span className="fac-badge fac-badge-gold" style={{ fontSize: '12px', padding: '7px 14px' }}>
          Syllabus Coverage: {subject.coverage}%
        </span>
      </div>

      {/* Tabs */}
      <div className="fac-tabs mb-4">
        {detailTabs.map(t => (
          <button
            key={t.id}
            type="button"
            className={`fac-tab-btn ${tab === t.id ? 'active' : ''}`}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'overview' && (
        <div className="row g-3">
          <div className="col-12 col-md-4">
            <div className="fac-card mb-0">
              <div className="fac-card-body">
                <span className="fac-eyebrow">ENROLLED</span>
                <h2 style={{ fontSize: '28px', fontWeight: 700, color: '#10264b', margin: '6px 0' }}>{subject.enrolledStudents}</h2>
                <p style={{ fontSize: '12px', color: '#8290a6', margin: 0 }}>Students across {subject.sections.join(' & ')}</p>
              </div>
            </div>
          </div>
          <div className="col-12 col-md-4">
            <div className="fac-card mb-0">
              <div className="fac-card-body">
                <span className="fac-eyebrow">WEEKLY WORKLOAD</span>
                <h2 style={{ fontSize: '28px', fontWeight: 700, color: '#10264b', margin: '6px 0' }}>{subject.weeklyHours} hrs</h2>
                <p style={{ fontSize: '12px', color: '#8290a6', margin: 0 }}>{subject.type} · {subject.credits} Credits</p>
              </div>
            </div>
          </div>
          <div className="col-12 col-md-4">
            <div className="fac-card mb-0">
              <div className="fac-card-body">
                <span className="fac-eyebrow">SYLLABUS UNITS</span>
                <h2 style={{ fontSize: '28px', fontWeight: 700, color: '#10264b', margin: '6px 0' }}>{subject.syllabusUnits.length} Units</h2>
                <p style={{ fontSize: '12px', color: '#8290a6', margin: 0 }}>{subject.coverage}% completed</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'students' && (
        <div className="fac-card">
          <div className="fac-card-header">
            <span className="fac-card-title">Enrolled Students ({subjStudents.length} shown)</span>
          </div>
          <div className="table-responsive">
            <table className="fac-table">
              <thead>
                <tr><th>Reg No</th><th>Name</th><th>Section</th><th>Attendance</th><th>CGPA</th><th>Status</th></tr>
              </thead>
              <tbody>
                {subjStudents.map(st => (
                  <tr key={st.id}>
                    <td style={{ fontWeight: 700 }}>{st.regNo}</td>
                    <td>{st.name}</td>
                    <td><span className="fac-badge fac-badge-navy">{st.section}</span></td>
                    <td style={{ fontWeight: 700, color: st.attendance < 75 ? '#c14c4c' : '#29935c' }}>{st.attendance}%</td>
                    <td>{st.cgpa}</td>
                    <td><span className={`fac-badge ${st.status === 'Good' ? 'fac-badge-green' : st.status === 'Borderline' ? 'fac-badge-amber' : 'fac-badge-red'}`}>{st.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'attendance' && (
        <div className="fac-card">
          <div className="fac-card-header">
            <span className="fac-card-title">Recent Attendance Sessions</span>
            <Link to="/faculty/attendance/mark" className="fac-btn fac-btn-primary fac-btn-sm">Mark Attendance</Link>
          </div>
          <div className="table-responsive">
            <table className="fac-table">
              <thead><tr><th>Date</th><th>Section</th><th>Present</th><th>Absent</th><th>Status</th></tr></thead>
              <tbody>
                {subjAttendance.map(a => (
                  <tr key={a.id}>
                    <td>{a.date}</td>
                    <td>{a.section}</td>
                    <td style={{ color: '#29935c', fontWeight: 700 }}>{a.present}</td>
                    <td style={{ color: '#c14c4c', fontWeight: 700 }}>{a.absent}</td>
                    <td><span className="fac-badge fac-badge-green">{a.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'materials' && (
        <div className="fac-card">
          <div className="fac-card-header">
            <span className="fac-card-title">Subject Study Materials ({subjMaterials.length})</span>
            <Link to="/faculty/materials" className="fac-btn fac-btn-primary fac-btn-sm">Manage Materials</Link>
          </div>
          <div className="fac-card-body d-flex flex-column gap-2">
            {subjMaterials.map(m => (
              <div key={m.id} className="p-3 rounded-3 d-flex justify-content-between align-items-center flex-wrap gap-2" style={{ background: '#f9fafc', border: '1px solid #e9edf4' }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '13.5px', color: '#10264b' }}>{m.title}</div>
                  <div style={{ fontSize: '11.5px', color: '#8290a6' }}>{m.unit} · {m.category} · {m.fileName}</div>
                </div>
                <span className="fac-badge fac-badge-green">{m.visibility}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'assignments' && (
        <div className="fac-card">
          <div className="fac-card-header">
            <span className="fac-card-title">Subject Assignments ({subjAssignments.length})</span>
            <Link to="/faculty/assignments" className="fac-btn fac-btn-primary fac-btn-sm">Manage Assignments</Link>
          </div>
          <div className="table-responsive">
            <table className="fac-table">
              <thead><tr><th>Title</th><th>Section</th><th>Due Date</th><th>Submitted</th><th>Status</th></tr></thead>
              <tbody>
                {subjAssignments.map(a => (
                  <tr key={a.id}>
                    <td style={{ fontWeight: 600 }}>{a.title}</td>
                    <td>{a.section}</td>
                    <td>{a.dueDate}</td>
                    <td>{a.submittedCount}/{a.totalStudents}</td>
                    <td><span className="fac-badge fac-badge-gold">{a.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'assessments' && (
        <div className="fac-card">
          <div className="fac-card-header">
            <span className="fac-card-title">Assessments ({subjAssessments.length})</span>
            <Link to="/faculty/assessments/marks" className="fac-btn fac-btn-primary fac-btn-sm">Enter Marks</Link>
          </div>
          <div className="table-responsive">
            <table className="fac-table">
              <thead><tr><th>Assessment</th><th>Type</th><th>Max Marks</th><th>Exam Date</th><th>Marks Status</th></tr></thead>
              <tbody>
                {subjAssessments.map(a => (
                  <tr key={a.id}>
                    <td style={{ fontWeight: 600 }}>{a.title}</td>
                    <td>{a.type}</td>
                    <td>{a.maxMarks}</td>
                    <td>{a.examDate}</td>
                    <td><span className="fac-badge fac-badge-navy">{a.marksStatus}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'lesson' && (
        <div className="fac-card">
          <div className="fac-card-header">
            <span className="fac-card-title"><BookOpen size={17} /> Syllabus Units &amp; Lesson Progress</span>
            <button
              type="button"
              className="fac-btn fac-btn-primary fac-btn-sm"
              onClick={() => notifyToast(`Lesson progress for ${subject.code} submitted for HOD monitoring (simulated).`)}
            >
              <CheckCircle2 size={14} /> Submit to HOD Monitoring
            </button>
          </div>
          <div className="table-responsive">
            <table className="fac-table">
              <thead>
                <tr><th>Unit</th><th>Topic Title</th><th>Hours Completed</th><th>Last Taught</th><th>Status</th><th>Update</th></tr>
              </thead>
              <tbody>
                {subject.syllabusUnits.map(u => (
                  <tr key={u.unit}>
                    <td style={{ fontWeight: 700 }}>Unit {u.unit}</td>
                    <td>{u.title}</td>
                    <td>{u.completed} / {u.hours} hrs</td>
                    <td>{u.lastDate}</td>
                    <td>
                      <span className={`fac-badge ${u.status === 'Completed' ? 'fac-badge-green' : u.status === 'In Progress' ? 'fac-badge-gold' : 'fac-badge-gray'}`}>
                        {u.status}
                      </span>
                    </td>
                    <td>
                      <select
                        className="form-select form-select-sm"
                        style={{ width: 135 }}
                        value={u.status}
                        onChange={(e) => {
                          const st = e.target.value;
                          const hrs = st === 'Completed' ? u.hours : st === 'In Progress' ? Math.max(1, Math.floor(u.hours / 2)) : 0;
                          updateLessonUnit(subject.id, u.unit, st, hrs);
                        }}
                      >
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'reports' && (
        <div className="fac-card">
          <div className="fac-card-body d-flex justify-content-between align-items-center flex-wrap gap-3">
            <div>
              <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#10264b', margin: '0 0 4px' }}>Subject Summary Report — {subject.code}</h3>
              <p style={{ fontSize: '12.5px', color: '#8290a6', margin: 0 }}>
                Generate attendance, syllabus coverage, and internal assessment reports for {subject.name}.
              </p>
            </div>
            <Link to="/faculty/reports" className="fac-btn fac-btn-primary">Open Reports Center</Link>
          </div>
        </div>
      )}
    </div>
  );
}
