import React, { useState } from 'react';
import { FaBullhorn, FaCalendarAlt, FaPlus, FaPaperPlane, FaCheckDouble, FaMobileAlt, FaUsers } from 'react-icons/fa';
import { useHod } from '../../data/HodContext';

const priorityStyle = {
  Urgent:    { bg: '#FEE2E2', color: '#DC2626' },
  Important: { bg: '#FEF3C7', color: '#D97706' },
  General:   { bg: '#fff3b8', color: '#594400' },
};

const targetStyle = {
  Faculty:    { bg: '#EDE9FE', color: '#7C3AED' },
  Students:   { bg: '#DCFCE7', color: '#16A34A' },
  Department: { bg: '#fff3b8', color: '#594400' },
};

export default function HodCommunication() {
  const { notices, meetings, addNotice, scheduleMeeting } = useHod();
  const [tab, setTab] = useState('notices');
  const [noticeModal, setNoticeModal] = useState(false);
  const [meetingModal, setMeetingModal] = useState(false);
  const [adminRecipient, setAdminRecipient] = useState('Vice Principal (Academics & Administration)');
  const [adminMemo, setAdminMemo] = useState({ subject: '', body: '' });

  const [nf, setNf] = useState({ title: '', target: 'Faculty', priority: 'Important', content: '' });
  const [mf, setMf] = useState({ title: '', date: '', time: '', venue: 'CSE Conference Hall B-301', agendaText: '' });

  const submitNotice = e => {
    e.preventDefault();
    addNotice(nf);
    setNf({ title: '', target: 'Faculty', priority: 'Important', content: '' });
    setNoticeModal(false);
  };

  const submitMeeting = e => {
    e.preventDefault();
    scheduleMeeting({
      title: mf.title, date: mf.date, time: mf.time, venue: mf.venue,
      agenda: mf.agendaText.split('\n').map(s => s.trim()).filter(Boolean)
    });
    setMf({ title: '', date: '', time: '', venue: 'CSE Conference Hall B-301', agendaText: '' });
    setMeetingModal(false);
  };

  const tabs = [
    { id: 'notices',  label: `Notices & Circulars (${notices.length})` },
    { id: 'meetings', label: `Meetings & Minutes (${meetings.length})` },
    { id: 'admin',    label: 'Admin Dispatch' },
  ];

  return (
    <div>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div style={{ display: 'flex', gap: 4, background: 'white', padding: 4, borderRadius: 10, border: '1px solid #E2E8F0', flexWrap: 'wrap' }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              padding: '0.42rem 0.95rem', border: 'none', borderRadius: 8, fontSize: '0.84rem',
              fontWeight: tab === t.id ? 700 : 500, cursor: 'pointer',
              background: tab === t.id ? '#ffc817' : 'transparent',
              color: tab === t.id ? '#10234a' : '#64748B', transition: 'all 0.15s',
              boxShadow: tab === t.id ? '0 2px 8px rgba(255,200,23,0.35)' : 'none'
            }}>{t.label}</button>
          ))}
        </div>
        {tab === 'notices' && (
          <button className="hod-btn hod-btn-primary" onClick={() => setNoticeModal(true)}>
            <FaBullhorn /> Broadcast Notice
          </button>
        )}
        {tab === 'meetings' && (
          <button className="hod-btn hod-btn-primary" onClick={() => setMeetingModal(true)}>
            <FaCalendarAlt /> Convene Meeting
          </button>
        )}
      </div>

      {/* NOTICES TAB */}
      {tab === 'notices' && (
        <div className="row g-3">
          <div className="col-12 col-lg-8">
            <div className="hod-card mb-0">
              <div className="hod-card-header">
                <span className="hod-card-title"><FaBullhorn style={{ color: '#D97706' }} /> Department Notice Board</span>
                <span className="hod-badge hod-badge-gray">{notices.length} notices</span>
              </div>
              <div>
                {notices.map((n, i) => {
                  const pc = priorityStyle[n.priority] || priorityStyle.General;
                  const tc = targetStyle[n.target] || { bg: '#F1F5F9', color: '#64748B' };
                  return (
                    <div key={n.id} style={{ padding: '1.1rem 1.25rem', borderBottom: i < notices.length - 1 ? '1px solid #F1F5F9' : 'none' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8, flexWrap: 'wrap', gap: 6 }}>
                        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                          <span style={{ fontSize: '0.68rem', fontWeight: 700, padding: '2px 9px', borderRadius: 999, background: pc.bg, color: pc.color }}>{n.priority}</span>
                          <span style={{ fontSize: '0.68rem', fontWeight: 700, padding: '2px 9px', borderRadius: 999, background: tc.bg, color: tc.color }}>To: {n.target}</span>
                        </div>
                        <span style={{ fontSize: '0.68rem', color: '#94A3B8' }}>{n.date} · {n.author}</span>
                      </div>
                      <div style={{ fontWeight: 700, color: '#1E293B', fontSize: '0.9rem', marginBottom: 6, lineHeight: 1.3 }}>{n.title}</div>
                      <p style={{ fontSize: '0.78rem', color: '#475569', margin: '0 0 10px', lineHeight: 1.5 }}>{n.content}</p>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: '0.72rem', fontWeight: 600, color: '#16A34A', background: '#DCFCE7', padding: '2px 10px', borderRadius: 999 }}>
                        <FaCheckDouble style={{ fontSize: '0.68rem' }} /> Published to Portal
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="col-12 col-lg-4">
            <div className="hod-card mb-0">
              <div className="hod-card-header">
                <span className="hod-card-title">Quick Channels</span>
              </div>
              <div className="hod-card-body" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {[
                  { Icon: FaMobileAlt, title: 'Faculty SMS/WhatsApp Gateway', desc: 'Instant alerts to all 28 faculty members.', action: 'Verify Gateway', color: '#16A34A' },
                  { Icon: FaUsers, title: 'Class Representative Group', desc: '6 CRs from Sem 4, 6, 8 for peer-cascaded notices.', action: 'Ping CRs', color: '#dcae18' },
                ].map((ch, i) => (
                  <div key={i} style={{ padding: '0.9rem', borderRadius: 10, border: '1px solid #E2E8F0', background: '#FAFCFF' }}>
                    <div style={{ display: 'flex', gap: 10, marginBottom: 6, alignItems: 'flex-start' }}>
                      <ch.Icon style={{ fontSize: '1.15rem', color: ch.color, marginTop: 2, flexShrink: 0 }} />
                      <div>
                        <div style={{ fontWeight: 700, fontSize: '0.84rem', color: '#1E293B', marginBottom: 2 }}>{ch.title}</div>
                        <div style={{ fontSize: '0.74rem', color: '#64748B' }}>{ch.desc}</div>
                      </div>
                    </div>
                    <button
                      className="hod-btn hod-btn-ghost hod-btn-sm"
                      style={{ width: '100%', justifyContent: 'center', marginTop: 4 }}
                      onClick={() => alert(`${ch.action} confirmed.`)}
                    >
                      {ch.action}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MEETINGS TAB */}
      {tab === 'meetings' && (
        <div className="hod-card">
          <div className="hod-card-header">
            <span className="hod-card-title"><FaCalendarAlt style={{ color: '#dcae18' }} /> Department Meetings & Minutes of Meeting (MoM)</span>
            <span className="hod-badge hod-badge-gray">{meetings.length} meetings</span>
          </div>
          <div>
            {meetings.map((m, i) => (
              <div key={m.id} style={{ padding: '1.25rem', borderBottom: i < meetings.length - 1 ? '1px solid #F1F5F9' : 'none' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8, gap: 8 }}>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    <span style={{
                      fontSize: '0.68rem', fontWeight: 700, padding: '2px 9px', borderRadius: 999,
                      background: m.status === 'Scheduled' ? '#fff3b8' : '#DCFCE7',
                      color: m.status === 'Scheduled' ? '#594400' : '#16A34A'
                    }}>{m.status}</span>
                    <span className="hod-badge hod-badge-gray">{m.venue}</span>
                  </div>
                  <span style={{ fontWeight: 700, color: '#594400', fontSize: '0.84rem' }}>{m.date} · {m.time}</span>
                </div>
                <div style={{ fontWeight: 700, color: '#1E293B', fontSize: '0.95rem', marginBottom: 10, lineHeight: 1.3 }}>{m.title}</div>

                <div style={{ marginBottom: 10 }}>
                  <div style={{ fontSize: '0.68rem', fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.4px', marginBottom: 6 }}>Agenda</div>
                  <ul style={{ margin: 0, paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: 3 }}>
                    {m.agenda.map((ag, j) => (
                      <li key={j} style={{ fontSize: '0.78rem', color: '#475569' }}>{ag}</li>
                    ))}
                  </ul>
                </div>

                {m.actionItems && m.actionItems.length > 0 && (
                  <div style={{ padding: '0.9rem', borderRadius: 10, background: '#F8FAFC', border: '1px solid #E2E8F0' }}>
                    <div style={{ fontSize: '0.68rem', fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.4px', marginBottom: 8 }}>Action Items</div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                      {m.actionItems.map((act, j) => (
                        <div key={j} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem' }}>
                          <span style={{ color: '#334155' }}>{act.task}</span>
                          <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                            <span className="hod-badge hod-badge-gray" style={{ fontSize: '0.68rem' }}>{act.owner}</span>
                            <span className={`hod-badge ${act.status === 'Completed' || act.status === 'Done' ? 'hod-badge-green' : 'hod-badge-amber'}`} style={{ fontSize: '0.68rem' }}>{act.status}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ADMIN DISPATCH */}
      {tab === 'admin' && (
        <div className="hod-card">
          <div className="hod-card-header">
            <span className="hod-card-title"><FaPaperPlane style={{ color: '#dcae18' }} /> HOD Official Memo to Administration</span>
          </div>
          <div className="hod-card-body">
            <p style={{ fontSize: '0.84rem', color: '#64748B', marginBottom: '1.25rem' }}>
              Official channel for escalating departmental matters, lab budget proposals, and administrative authorizations to Central Administration.
            </p>
            <div className="row g-3">
              <div className="col-12 col-md-6">
                <label className="form-label">Recipient Office</label>
                <select className="form-select" value={adminRecipient} onChange={e => setAdminRecipient(e.target.value)}>
                  <option>Vice Principal (Academics & Administration)</option>
                  <option>Principal's Office</option>
                  <option>Controller of Examinations (CoE)</option>
                  <option>Dean — Student Affairs</option>
                  <option>Director — Research & Development</option>
                </select>
              </div>
              <div className="col-12 col-md-6">
                <label className="form-label">Subject Line</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. Request for GPU Workstations — CSE Lab 4"
                  value={adminMemo.subject}
                  onChange={e => setAdminMemo({ ...adminMemo, subject: e.target.value })}
                />
              </div>
              <div className="col-12">
                <label className="form-label">Official Note / Detailed Proposal</label>
                <textarea
                  className="form-control"
                  rows={6}
                  placeholder="Enter the official departmental submission..."
                  value={adminMemo.body}
                  onChange={e => setAdminMemo({ ...adminMemo, body: e.target.value })}
                />
              </div>
              <div className="col-12 d-flex justify-content-end gap-2">
                <button className="hod-btn hod-btn-ghost" onClick={() => setAdminMemo({ subject: '', body: '' })}>Clear</button>
                <button
                  className="hod-btn hod-btn-primary"
                  onClick={() => { alert(`Official memo dispatched to ${adminRecipient} with cryptographic timestamp.`); setAdminMemo({ subject: '', body: '' }); }}
                >
                  <FaPaperPlane /> Dispatch Official Memo
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* NOTICE MODAL */}
      {noticeModal && (
        <div className="modal show d-block" style={{ background: 'rgba(15,45,86,0.5)', backdropFilter: 'blur(3px)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Broadcast Department Circular</h5>
                <button className="btn-close" onClick={() => setNoticeModal(false)} />
              </div>
              <form onSubmit={submitNotice}>
                <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                  <div>
                    <label className="form-label">Notice Title</label>
                    <input className="form-control" placeholder="e.g. Schedule of Remedial Tests" required value={nf.title} onChange={e => setNf({ ...nf, title: e.target.value })} />
                  </div>
                  <div className="row g-2">
                    <div className="col-6">
                      <label className="form-label">Target Audience</label>
                      <select className="form-select" value={nf.target} onChange={e => setNf({ ...nf, target: e.target.value })}>
                        <option>Faculty</option><option>Students</option><option>Department</option>
                      </select>
                    </div>
                    <div className="col-6">
                      <label className="form-label">Priority</label>
                      <select className="form-select" value={nf.priority} onChange={e => setNf({ ...nf, priority: e.target.value })}>
                        <option>Urgent</option><option>Important</option><option>General</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="form-label">Notice Content</label>
                    <textarea className="form-control" rows={4} required placeholder="Enter the circular content..." value={nf.content} onChange={e => setNf({ ...nf, content: e.target.value })} />
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="hod-btn hod-btn-ghost" onClick={() => setNoticeModal(false)}>Cancel</button>
                  <button type="submit" className="hod-btn hod-btn-primary"><FaBullhorn /> Broadcast Now</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* MEETING MODAL */}
      {meetingModal && (
        <div className="modal show d-block" style={{ background: 'rgba(15,45,86,0.5)', backdropFilter: 'blur(3px)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Convene Department Meeting</h5>
                <button className="btn-close" onClick={() => setMeetingModal(false)} />
              </div>
              <form onSubmit={submitMeeting}>
                <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                  <div>
                    <label className="form-label">Meeting Title</label>
                    <input className="form-control" placeholder="e.g. End-Semester Exam Preparedness" required value={mf.title} onChange={e => setMf({ ...mf, title: e.target.value })} />
                  </div>
                  <div className="row g-2">
                    <div className="col-6">
                      <label className="form-label">Date</label>
                      <input type="date" className="form-control" required value={mf.date} onChange={e => setMf({ ...mf, date: e.target.value })} />
                    </div>
                    <div className="col-6">
                      <label className="form-label">Time</label>
                      <input type="text" className="form-control" placeholder="e.g. 03:30 PM – 04:30 PM" required value={mf.time} onChange={e => setMf({ ...mf, time: e.target.value })} />
                    </div>
                  </div>
                  <div>
                    <label className="form-label">Venue</label>
                    <input type="text" className="form-control" value={mf.venue} onChange={e => setMf({ ...mf, venue: e.target.value })} />
                  </div>
                  <div>
                    <label className="form-label">Agenda Points (one per line)</label>
                    <textarea className="form-control" rows={4} placeholder="Enter discussion points..." value={mf.agendaText} onChange={e => setMf({ ...mf, agendaText: e.target.value })} />
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="hod-btn hod-btn-ghost" onClick={() => setMeetingModal(false)}>Cancel</button>
                  <button type="submit" className="hod-btn hod-btn-primary"><FaCalendarAlt /> Schedule & Notify</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
