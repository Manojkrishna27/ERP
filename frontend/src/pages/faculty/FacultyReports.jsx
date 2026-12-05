import { useState, useMemo } from 'react';
import { FileBarChart, Download, Printer } from 'lucide-react';
import { useFaculty } from '../../data/useFaculty';

const reportTypes = [
  { id: 'attendance', label: 'Attendance Report' },
  { id: 'shortage', label: 'Attendance Shortage Report' },
  { id: 'assignment-sub', label: 'Assignment Submission Report' },
  { id: 'assignment-eval', label: 'Assignment Evaluation Report' },
  { id: 'assessment', label: 'Internal Assessment Report' },
  { id: 'performance', label: 'Student Performance Report' },
  { id: 'syllabus', label: 'Syllabus Coverage Report' },
  { id: 'workload', label: 'Faculty Workload Report' },
];

export default function FacultyReports({ defaultType = 'attendance' }) {
  const {
    subjects,
    students,
    attendanceHistory,
    assignments,
    submissions,
    assessments,
    notifyToast,
  } = useFaculty();

  const [reportType, setReportType] = useState(defaultType);
  const [subjectFilter, setSubjectFilter] = useState('ALL');
  const [sectionFilter, setSectionFilter] = useState('ALL');

  const preview = useMemo(() => {
    if (reportType === 'attendance') {
      const rows = attendanceHistory.filter(a => (subjectFilter === 'ALL' || a.subjectCode === subjectFilter) && (sectionFilter === 'ALL' || a.section === sectionFilter));
      return {
        headers: ['Date', 'Subject', 'Section', 'Total', 'Present', 'Absent'],
        rows: rows.map(r => [r.date, r.subjectCode, r.section, r.total, r.present, r.absent]),
      };
    }
    if (reportType === 'shortage') {
      const rows = students.filter(s => s.attendance < 75 && (sectionFilter === 'ALL' || s.section === sectionFilter));
      return {
        headers: ['Reg No', 'Student', 'Section', 'Attended', 'Total', 'Attendance %'],
        rows: rows.map(s => [s.regNo, s.name, s.section, s.attendedClasses, s.totalClasses, `${s.attendance}%`]),
      };
    }
    if (reportType === 'assignment-sub') {
      const rows = assignments.filter(a => (subjectFilter === 'ALL' || a.subjectCode === subjectFilter) && (sectionFilter === 'ALL' || a.section === sectionFilter));
      return {
        headers: ['Assignment', 'Subject', 'Section', 'Due Date', 'Submitted', 'Status'],
        rows: rows.map(a => [a.title, a.subjectCode, a.section, a.dueDate, `${a.submittedCount}/${a.totalStudents}`, a.status]),
      };
    }
    if (reportType === 'assignment-eval') {
      return {
        headers: ['Reg No', 'Student', 'Assignment', 'Submitted', 'Status', 'Marks'],
        rows: submissions.map(s => [s.regNo, s.studentName, s.assignmentTitle, s.submittedDate, s.status, s.marks !== '' ? `${s.marks}/${s.maxMarks}` : '-']),
      };
    }
    if (reportType === 'assessment') {
      const rows = assessments.filter(a => (subjectFilter === 'ALL' || a.subjectCode === subjectFilter) && (sectionFilter === 'ALL' || a.section === sectionFilter));
      return {
        headers: ['Assessment', 'Subject', 'Section', 'Type', 'Max Marks', 'Status'],
        rows: rows.map(a => [a.title, a.subjectCode, a.section, a.type, a.maxMarks, a.marksStatus]),
      };
    }
    if (reportType === 'performance') {
      const rows = students.filter(s => sectionFilter === 'ALL' || s.section === sectionFilter);
      return {
        headers: ['Reg No', 'Student', 'Section', 'CGPA', 'Attendance %', 'Standing'],
        rows: rows.map(s => [s.regNo, s.name, s.section, s.cgpa, `${s.attendance}%`, s.status]),
      };
    }
    if (reportType === 'syllabus') {
      const rows = subjects.filter(s => subjectFilter === 'ALL' || s.code === subjectFilter);
      return {
        headers: ['Code', 'Subject', 'Semester', 'Sections', 'Units', 'Coverage %'],
        rows: rows.map(s => [s.code, s.name, s.semester, s.sections.join(', '), s.syllabusUnits.length, `${s.coverage}%`]),
      };
    }
    return {
      headers: ['Code', 'Subject', 'Type', 'Sections', 'Credits', 'Weekly Hours'],
      rows: subjects.map(s => [s.code, s.name, s.type, s.sections.join(', '), s.credits, `${s.weeklyHours} hrs`]),
    };
  }, [reportType, subjectFilter, sectionFilter, attendanceHistory, students, assignments, submissions, assessments, subjects]);

  const exportCsv = () => {
    const csvLines = [
      preview.headers.join(','),
      ...preview.rows.map(r => r.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(',')),
    ];
    const blob = new Blob([csvLines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `faculty_${reportType}_report.csv`;
    link.click();
    URL.revokeObjectURL(url);
    notifyToast(`Exported ${reportType} report as CSV.`);
  };

  return (
    <div className="fac-page">
      <div className="fac-welcome">
        <div>
          <span className="fac-eyebrow">REPORTS</span>
          <h1>Faculty Reports Center</h1>
          <p>Generate, preview, and export attendance, assessment, syllabus, and workload reports.</p>
        </div>
        <div className="d-flex gap-2">
          <button type="button" className="fac-btn fac-btn-outline" onClick={() => window.print()}>
            <Printer size={15} /> Print / PDF
          </button>
          <button type="button" className="fac-btn fac-btn-primary" onClick={exportCsv}>
            <Download size={15} /> Export CSV
          </button>
        </div>
      </div>

      <div className="fac-card mb-3">
        <div className="fac-card-body row g-3">
          <div className="col-12 col-md-4">
            <label className="form-label">Report Type</label>
            <select className="form-select" value={reportType} onChange={(e) => setReportType(e.target.value)}>
              {reportTypes.map(rt => <option key={rt.id} value={rt.id}>{rt.label}</option>)}
            </select>
          </div>
          <div className="col-6 col-md-4">
            <label className="form-label">Subject</label>
            <select className="form-select" value={subjectFilter} onChange={(e) => setSubjectFilter(e.target.value)}>
              <option value="ALL">All Subjects</option>
              {subjects.map(s => <option key={s.id} value={s.code}>{s.code} — {s.name}</option>)}
            </select>
          </div>
          <div className="col-6 col-md-4">
            <label className="form-label">Section</label>
            <select className="form-select" value={sectionFilter} onChange={(e) => setSectionFilter(e.target.value)}>
              <option value="ALL">All Sections</option>
              <option value="CSE-A">CSE-A</option>
              <option value="CSE-B">CSE-B</option>
            </select>
          </div>
        </div>
      </div>

      <div className="fac-card">
        <div className="fac-card-header">
          <span className="fac-card-title">
            <FileBarChart size={17} style={{ color: '#bd941d' }} />
            {reportTypes.find(r => r.id === reportType)?.label} Preview ({preview.rows.length} rows)
          </span>
        </div>
        <div className="table-responsive">
          <table className="fac-table">
            <thead>
              <tr>{preview.headers.map(h => <th key={h}>{h}</th>)}</tr>
            </thead>
            <tbody>
              {preview.rows.length === 0 ? (
                <tr><td colSpan={preview.headers.length} className="text-center py-4 text-muted">No records match the selected filters.</td></tr>
              ) : (
                preview.rows.map((row, idx) => (
                  <tr key={idx}>
                    {row.map((cell, j) => <td key={j}>{cell}</td>)}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
