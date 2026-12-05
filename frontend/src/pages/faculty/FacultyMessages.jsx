import { useState } from 'react';
import { Mail, Send } from 'lucide-react';
import { useFaculty } from '../../data/useFaculty';

export default function FacultyMessages() {
  const { messages, sendMessage } = useFaculty();
  const [recipient, setRecipient] = useState('Dr. K. S. Ramanathan (HOD)');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');

  const handleSend = (e) => {
    e.preventDefault();
    if (!subject.trim() || !body.trim()) return;
    sendMessage({ sender: `To: ${recipient}`, role: 'Outgoing (Simulated)', subject, body });
    setSubject('');
    setBody('');
  };

  return (
    <div className="fac-page">
      <div className="fac-welcome">
        <div>
          <span className="fac-eyebrow">COMMUNICATION</span>
          <h1>Messages</h1>
          <p>Communicate with HOD, Exam Cell, and class representatives (simulated).</p>
        </div>
      </div>

      <div className="row g-3">
        <div className="col-12 col-lg-7">
          <div className="fac-card mb-0 h-100">
            <div className="fac-card-header">
              <span className="fac-card-title"><Mail size={17} style={{ color: '#bd941d' }} /> Inbox &amp; Sent ({messages.length})</span>
            </div>
            <div className="fac-card-body d-flex flex-column gap-3">
              {messages.map(m => (
                <div key={m.id} className="p-3 rounded-3" style={{ background: '#f9fafc', border: '1px solid #e9edf4' }}>
                  <div className="d-flex justify-content-between align-items-center mb-1">
                    <strong style={{ fontSize: '13px', color: '#10264b' }}>{m.sender}</strong>
                    <span style={{ fontSize: '11px', color: '#8793a8' }}>{m.time}</span>
                  </div>
                  <div style={{ fontSize: '12px', fontWeight: 700, color: '#9b761e', marginBottom: 4 }}>{m.subject}</div>
                  <p style={{ fontSize: '12.5px', color: '#53627b', margin: 0 }}>{m.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="col-12 col-lg-5">
          <div className="fac-card mb-0">
            <div className="fac-card-header">
              <span className="fac-card-title"><Send size={16} style={{ color: '#bd941d' }} /> Compose Message</span>
            </div>
            <form onSubmit={handleSend} className="fac-card-body d-flex flex-column gap-3">
              <div>
                <label className="form-label">Recipient</label>
                <select className="form-select" value={recipient} onChange={(e) => setRecipient(e.target.value)}>
                  <option>Dr. K. S. Ramanathan (HOD)</option>
                  <option>Exam Cell Coordinator</option>
                  <option>III Year CSE-A Class Representative</option>
                </select>
              </div>
              <div>
                <label className="form-label">Subject *</label>
                <input className="form-control" required value={subject} onChange={(e) => setSubject(e.target.value)} />
              </div>
              <div>
                <label className="form-label">Message *</label>
                <textarea className="form-control" rows="4" required value={body} onChange={(e) => setBody(e.target.value)} />
              </div>
              <button type="submit" className="fac-btn fac-btn-primary">
                <Send size={15} /> Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
