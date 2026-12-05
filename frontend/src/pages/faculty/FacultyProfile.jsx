import { useState } from 'react';
import { User, Save, Lock } from 'lucide-react';
import { useFaculty } from '../../data/useFaculty';

export default function FacultyProfile() {
  const { profile, updateProfile, subjects } = useFaculty();
  const [phone, setPhone] = useState(profile.phone);
  const [cabin, setCabin] = useState(profile.cabin);
  const [specialization, setSpecialization] = useState(profile.specialization);

  const handleSave = (e) => {
    e.preventDefault();
    updateProfile({ phone, cabin, specialization });
  };

  return (
    <div className="fac-page">
      <div className="fac-welcome">
        <div>
          <span className="fac-eyebrow">PROFILE &amp; SETTINGS</span>
          <h1>Faculty Profile</h1>
          <p>View your institutional assignment details and update permitted contact preferences.</p>
        </div>
      </div>

      <div className="row g-3">
        <div className="col-12 col-lg-5">
          <div className="fac-card mb-0 h-100">
            <div className="fac-card-body">
              <div className="d-flex align-items-center gap-3 mb-4">
                <div className="fac-profile-avatar" style={{ width: 64, height: 64, fontSize: '20px' }}>{profile.initials}</div>
                <div>
                  <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#10264b', margin: '0 0 3px' }}>{profile.name}</h3>
                  <div style={{ fontSize: '12.5px', color: '#8290a6' }}>{profile.designation} · {profile.empId}</div>
                </div>
              </div>

              <div className="d-flex flex-column gap-2" style={{ fontSize: '13px' }}>
                <div><strong>Department:</strong> {profile.department}</div>
                <div><strong>Email:</strong> {profile.email}</div>
                <div><strong>Qualification:</strong> {profile.qualification}</div>
                <div><strong>Experience:</strong> {profile.experienceYears} Years (Joined {profile.joinedDate})</div>
                <div><strong>Assigned Subjects:</strong> {subjects.map(s => s.code).join(', ')}</div>
              </div>

              <div className="p-2 rounded-3 mt-4 d-flex align-items-center gap-2" style={{ background: '#f5f7fb', fontSize: '11.5px', color: '#53627b' }}>
                <Lock size={14} /> Employee ID, designation, and department are managed by HR/Administration.
              </div>
            </div>
          </div>
        </div>

        <div className="col-12 col-lg-7">
          <div className="fac-card mb-0">
            <div className="fac-card-header">
              <span className="fac-card-title"><User size={17} style={{ color: '#bd941d' }} /> Editable Contact &amp; Academic Bio</span>
            </div>
            <form onSubmit={handleSave} className="fac-card-body d-flex flex-column gap-3">
              <div>
                <label className="form-label">Contact Phone</label>
                <input className="form-control" value={phone} onChange={(e) => setPhone(e.target.value)} />
              </div>
              <div>
                <label className="form-label">Cabin / Office Location</label>
                <input className="form-control" value={cabin} onChange={(e) => setCabin(e.target.value)} />
              </div>
              <div>
                <label className="form-label">Areas of Specialization</label>
                <textarea className="form-control" rows="3" value={specialization} onChange={(e) => setSpecialization(e.target.value)} />
              </div>
              <div>
                <button type="submit" className="fac-btn fac-btn-primary">
                  <Save size={15} /> Save Profile Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
