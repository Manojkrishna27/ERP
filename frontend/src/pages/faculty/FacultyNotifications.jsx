import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, CheckCheck } from 'lucide-react';
import { useFaculty } from '../../data/useFaculty';

export default function FacultyNotifications() {
  const { notifications, markNotificationRead, markAllNotificationsRead } = useFaculty();
  const [filter, setFilter] = useState('ALL');
  const navigate = useNavigate();

  const list = notifications.filter(n => (filter === 'ALL' ? true : filter === 'UNREAD' ? n.unread : !n.unread));

  return (
    <div className="fac-page">
      <div className="fac-welcome">
        <div>
          <span className="fac-eyebrow">COMMUNICATION</span>
          <h1>Notifications</h1>
          <p>Attendance reminders, assignment alerts, approval updates, and exam notices.</p>
        </div>
        <button type="button" className="fac-btn fac-btn-outline" onClick={markAllNotificationsRead}>
          <CheckCheck size={16} /> Mark All Read
        </button>
      </div>

      <div className="fac-tabs mb-3" style={{ width: 'fit-content' }}>
        {[
          { id: 'ALL', label: `All (${notifications.length})` },
          { id: 'UNREAD', label: `Unread (${notifications.filter(n => n.unread).length})` },
          { id: 'READ', label: 'Read' },
        ].map(t => (
          <button key={t.id} type="button" className={`fac-tab-btn ${filter === t.id ? 'active' : ''}`} onClick={() => setFilter(t.id)}>
            {t.label}
          </button>
        ))}
      </div>

      <div className="fac-card">
        <div className="fac-card-header">
          <span className="fac-card-title"><Bell size={17} style={{ color: '#bd941d' }} /> Notification Feed</span>
        </div>
        <div className="fac-card-body d-flex flex-column gap-2">
          {list.map(n => (
            <div
              key={n.id}
              className="p-3 rounded-3 d-flex justify-content-between align-items-start gap-3 flex-wrap"
              style={{
                background: n.unread ? '#fffdf4' : '#f9fafc',
                border: `1px solid ${n.unread ? '#f5c842' : '#e9edf4'}`,
                cursor: 'pointer',
              }}
              onClick={() => {
                markNotificationRead(n.id);
                navigate(n.link);
              }}
            >
              <div>
                <div className="d-flex align-items-center gap-2 mb-1">
                  {n.unread && <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#e85c5c' }} />}
                  <span className="fac-badge fac-badge-gold">{n.category}</span>
                  <span style={{ fontSize: '11px', color: '#8793a8' }}>{n.time}</span>
                </div>
                <div style={{ fontWeight: 700, fontSize: '13.5px', color: '#10264b' }}>{n.title}</div>
                <div style={{ fontSize: '12px', color: '#53627b', marginTop: 2 }}>{n.message}</div>
              </div>
              <span style={{ fontSize: '12px', fontWeight: 700, color: '#9b761e' }}>Open →</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
