import { useState } from 'react';
import { CalendarDays } from 'lucide-react';
import { useFaculty } from '../../data/useFaculty';

export default function FacultyCalendar() {
  const { calendarEvents } = useFaculty();
  const [cat, setCat] = useState('ALL');

  const filtered = calendarEvents.filter(e => cat === 'ALL' || e.category === cat);

  const badgeFor = (c) => {
    if (c === 'Examination') return 'fac-badge-red';
    if (c === 'Assignment') return 'fac-badge-amber';
    if (c === 'Holiday') return 'fac-badge-green';
    return 'fac-badge-gold';
  };

  return (
    <div className="fac-page">
      <div className="fac-welcome">
        <div>
          <span className="fac-eyebrow">TEACHING &amp; CLASSES</span>
          <h1>Academic Calendar</h1>
          <p>Examinations, assignment deadlines, holidays, and department activities.</p>
        </div>

        <select className="form-select" style={{ width: 'auto' }} value={cat} onChange={(e) => setCat(e.target.value)}>
          <option value="ALL">All Categories</option>
          <option value="Examination">Examination</option>
          <option value="Assignment">Assignment</option>
          <option value="Department Event">Department Event</option>
          <option value="Academic Activity">Academic Activity</option>
          <option value="Holiday">Holiday</option>
        </select>
      </div>

      <div className="fac-card">
        <div className="fac-card-header">
          <span className="fac-card-title"><CalendarDays size={17} style={{ color: '#bd941d' }} /> Scheduled Events ({filtered.length})</span>
        </div>
        <div className="fac-card-body d-flex flex-column gap-3">
          {filtered.map(ev => (
            <div key={ev.id} className="p-3 rounded-3 d-flex justify-content-between align-items-start gap-3 flex-wrap" style={{ background: '#f9fafc', border: '1px solid #e9edf4' }}>
              <div className="d-flex gap-3 align-items-start">
                <div style={{ width: 42, height: 42, borderRadius: 10, background: '#fff5d8', color: '#bd941d', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                  <CalendarDays size={19} />
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '14px', color: '#10264b' }}>{ev.title}</div>
                  <div style={{ fontSize: '12px', color: '#53627b', marginTop: 3 }}>{ev.description}</div>
                </div>
              </div>
              <div className="text-end">
                <span className={`fac-badge ${badgeFor(ev.category)} mb-1`}>{ev.category}</span>
                <div style={{ fontSize: '12px', fontWeight: 700, color: '#263956' }}>{ev.date}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
