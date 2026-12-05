import { Link } from 'react-router-dom';
import { Layers, Users, ArrowRight } from 'lucide-react';
import { useFaculty } from '../../data/useFaculty';

export default function FacultyClasses() {
  const { classes } = useFaculty();

  return (
    <div className="fac-page">
      <div className="fac-welcome">
        <div>
          <span className="fac-eyebrow">TEACHING &amp; CLASSES</span>
          <h1>My Assigned Classes</h1>
          <p>Assigned classes, sections, student strength, and subjects handled.</p>
        </div>
      </div>

      <div className="row g-3">
        {classes.map(cls => (
          <div className="col-12 col-md-6 col-xl-4" key={cls.id}>
            <div className="fac-card mb-0 h-100 d-flex flex-column">
              <div className="fac-card-header">
                <span className="fac-card-title"><Layers size={17} style={{ color: '#bd941d' }} /> {cls.className}</span>
                <span className="fac-badge fac-badge-navy">{cls.section}</span>
              </div>
              <div className="fac-card-body flex-grow-1 d-flex flex-column">
                <div style={{ fontSize: '12px', color: '#8290a6', marginBottom: 12 }}>
                  {cls.department} · {cls.semester} · AY {cls.academicYear}
                </div>

                <div className="d-flex justify-content-between mb-3" style={{ fontSize: '12.5px' }}>
                  <span className="d-flex align-items-center gap-1"><Users size={15} /> <strong>{cls.strength}</strong> Students</span>
                  <span>Avg Attendance: <strong style={{ color: '#29935c' }}>{cls.avgAttendance}%</strong></span>
                </div>

                <div className="mb-3">
                  <div style={{ fontSize: '11px', fontWeight: 700, color: '#8290a6', textTransform: 'uppercase', marginBottom: 6 }}>
                    Assigned Subjects
                  </div>
                  <div className="d-flex flex-column gap-1">
                    {cls.subjects.map(s => (
                      <div key={s} style={{ fontSize: '12.5px', padding: '6px 10px', borderRadius: 7, background: '#f9fafc', border: '1px solid #e9edf4' }}>
                        {s}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-auto d-flex gap-2">
                  <Link to="/faculty/students" className="fac-btn fac-btn-primary fac-btn-sm flex-fill">
                    Student List <ArrowRight size={13} />
                  </Link>
                  <Link to="/faculty/attendance/mark" className="fac-btn fac-btn-outline fac-btn-sm flex-fill">
                    Mark Attendance
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
