import { useState } from 'react';
import { Clock, CalendarDays } from 'lucide-react';
import { useFaculty } from '../../data/useFaculty';

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

export default function FacultyTimetable() {
  const { timetable } = useFaculty();
  const [view, setView] = useState('weekly');
  const [selectedDay, setSelectedDay] = useState('Monday');

  const dayList = timetable.filter(t => t.day === selectedDay);

  const badgeFor = (status) => {
    if (status === 'Completed') return 'fac-badge-green';
    if (status === 'Current') return 'fac-badge-gold';
    return 'fac-badge-navy';
  };

  return (
    <div className="fac-page">
      <div className="fac-welcome">
        <div>
          <span className="fac-eyebrow">TEACHING &amp; CLASSES</span>
          <h1>Class Timetable</h1>
          <p>Daily and weekly period-wise teaching schedule across assigned classes.</p>
        </div>

        <div className="fac-tabs">
          <button type="button" className={`fac-tab-btn ${view === 'daily' ? 'active' : ''}`} onClick={() => setView('daily')}>
            Daily View
          </button>
          <button type="button" className={`fac-tab-btn ${view === 'weekly' ? 'active' : ''}`} onClick={() => setView('weekly')}>
            Weekly View
          </button>
        </div>
      </div>

      {view === 'daily' ? (
        <div className="fac-card">
          <div className="fac-card-header">
            <span className="fac-card-title"><Clock size={17} style={{ color: '#bd941d' }} /> {selectedDay} Schedule</span>
            <select className="form-select form-select-sm" style={{ width: 'auto' }} value={selectedDay} onChange={(e) => setSelectedDay(e.target.value)}>
              {days.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
          <div className="table-responsive">
            <table className="fac-table">
              <thead>
                <tr><th>Period</th><th>Time</th><th>Subject</th><th>Class &amp; Section</th><th>Room</th><th>Status</th></tr>
              </thead>
              <tbody>
                {dayList.map(t => (
                  <tr key={t.id}>
                    <td style={{ fontWeight: 700 }}>Period {t.period}</td>
                    <td>{t.startTime} - {t.endTime}</td>
                    <td><strong>{t.subjectCode}</strong> — {t.subject}</td>
                    <td>{t.className} ({t.section})</td>
                    <td>{t.room}</td>
                    <td><span className={`fac-badge ${badgeFor(t.status)}`}>{t.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="row g-3">
          {days.map(day => {
            const slots = timetable.filter(t => t.day === day);
            return (
              <div className="col-12 col-lg-6" key={day}>
                <div className="fac-card mb-0 h-100">
                  <div className="fac-card-header">
                    <span className="fac-card-title"><CalendarDays size={16} style={{ color: '#bd941d' }} /> {day}</span>
                    <span className="fac-badge fac-badge-gray">{slots.length} classes</span>
                  </div>
                  <div className="fac-card-body d-flex flex-column gap-2">
                    {slots.map(t => (
                      <div key={t.id} className="p-3 rounded-3 d-flex justify-content-between align-items-center gap-2 flex-wrap" style={{ background: '#f9fafc', border: '1px solid #e9edf4' }}>
                        <div>
                          <div style={{ fontSize: '11px', color: '#8290a6', fontWeight: 600 }}>
                            Period {t.period} · {t.startTime} - {t.endTime} · {t.room}
                          </div>
                          <div style={{ fontSize: '13px', fontWeight: 700, color: '#10264b' }}>
                            {t.subjectCode}: {t.subject}
                          </div>
                          <div style={{ fontSize: '11.5px', color: '#53627b' }}>{t.className} ({t.section})</div>
                        </div>
                        <span className={`fac-badge ${badgeFor(t.status)}`}>{t.status}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
