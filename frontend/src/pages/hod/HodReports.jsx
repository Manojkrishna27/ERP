import React, { useState } from 'react';
import {
  FaChartBar,
  FaFilePdf,
  FaFileExcel,
  FaDownload,
  FaFilter,
  FaChartLine,
  FaUsers,
  FaCheckCircle,
  FaExclamationCircle
} from 'react-icons/fa';
import { useHod } from '../../data/HodContext';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  LineChart,
  Line,
  CartesianGrid,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const attendanceData = [
  { section: 'CSE-4A', avgAttendance: 89, belowThreshold: 3 },
  { section: 'CSE-4B', avgAttendance: 84, belowThreshold: 5 },
  { section: 'CSE-6A', avgAttendance: 88, belowThreshold: 4 },
  { section: 'CSE-6B', avgAttendance: 83, belowThreshold: 6 },
  { section: 'CSE-8A', avgAttendance: 92, belowThreshold: 1 },
  { section: 'CSE-8B', avgAttendance: 91, belowThreshold: 2 }
];

const syllabusProgressData = [
  { course: 'CS601 (Dist Sys)', covered: 72, target: 70 },
  { course: 'CS402 (Algorithms)', covered: 58, target: 65 },
  { course: 'CS608 (Cloud)', covered: 80, target: 70 },
  { course: 'CS801 (Deep Learn)', covered: 65, target: 65 },
  { course: 'CS404 (Operating Sys)', covered: 45, target: 60 }
];

const riskDistributionData = [
  { name: 'Low Risk (>75% & Clear)', value: 430, color: '#10b981' },
  { name: 'Moderate Risk (Borderline)', value: 36, color: '#f59e0b' },
  { name: 'Critical Shortage (<75%)', value: 14, color: '#ef4444' }
];

export default function HodReports() {
  const { departmentInfo, facultyList } = useHod();
  const [reportType, setReportType] = useState('attendance');

  const downloadReport = (format) => {
    alert(`Exporting ${reportType.toUpperCase()} Report in ${format.toUpperCase()} format with Dr. K.S. Ramanathan HOD digital seal.`);
  };

  return (
    <div className="hod-reports-container">
      {/* HEADER & EXPORT ACTIONS */}
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <ul className="nav nav-pills bg-white p-1 rounded-3 border shadow-sm">
          <li className="nav-item">
            <button
              className={`nav-link ${reportType === 'attendance' ? 'active' : ''}`}
              onClick={() => setReportType('attendance')}
            >
              Attendance & Shortage Audit
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`nav-link ${reportType === 'syllabus' ? 'active' : ''}`}
              onClick={() => setReportType('syllabus')}
            >
              Faculty Workload & Coverage
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`nav-link ${reportType === 'atrisk' ? 'active' : ''}`}
              onClick={() => setReportType('atrisk')}
            >
              Student Progression & Risk Metrics
            </button>
          </li>
        </ul>

        <div className="d-flex align-items-center gap-2">
          <button className="btn btn-outline-danger btn-sm d-flex align-items-center gap-1" onClick={() => downloadReport('pdf')}>
            <FaFilePdf /> Export Official PDF
          </button>
          <button className="btn btn-outline-success btn-sm d-flex align-items-center gap-1" onClick={() => downloadReport('excel')}>
            <FaFileExcel /> Export Excel (XLSX)
          </button>
        </div>
      </div>

      {/* REPORT VIEW 1: ATTENDANCE & SHORTAGES */}
      {reportType === 'attendance' && (
        <div className="row g-4">
          <div className="col-12 col-lg-8">
            <div className="hod-card h-100 mb-0">
              <div className="hod-card-header bg-light">
                <h5 className="hod-card-title mb-0">Section-wise Average Attendance & Shortages</h5>
              </div>
              <div className="hod-card-body" style={{ height: '360px' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={attendanceData} margin={{ top: 20, right: 30, left: 0, bottom: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="section" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="avgAttendance" fill="#ffc817" name="Average Attendance %" />
                    <Bar dataKey="belowThreshold" fill="#ef4444" name="Students < 75%" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div className="col-12 col-lg-4">
            <div className="hod-card h-100 mb-0">
              <div className="hod-card-header bg-light">
                <h5 className="hod-card-title mb-0">Key Department Insights</h5>
              </div>
              <div className="hod-card-body">
                <div className="p-3 border rounded-3 bg-light mb-3">
                  <div className="text-muted small">Department Average</div>
                  <h3 className="text-primary mb-0 font-monospace">87.4%</h3>
                  <small className="text-success">+1.8% compared to previous cycle</small>
                </div>

                <div className="p-3 border rounded-3 bg-danger-subtle text-danger-emphasis mb-3">
                  <div className="fw-bold mb-1">Condonation Notice Mandate</div>
                  <small className="d-block mb-2">
                    Total 14 students across Sem 4 & 6 are currently under the 75% university bar.
                  </small>
                  <button className="btn btn-sm btn-danger py-0 px-2" onClick={() => alert("Parent warning SMS & letters dispatched.")}>
                    Dispatch Parent Registered Notice
                  </button>
                </div>

                <div className="p-3 border rounded-3 bg-white">
                  <h6 className="fw-bold text-dark mb-1">Best Performing Section</h6>
                  <p className="small text-muted mb-0">
                    <strong>CSE-8A (Final Year)</strong> leads with <strong>92.0%</strong> regular presence.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* REPORT VIEW 2: SYLLABUS & WORKLOAD */}
      {reportType === 'syllabus' && (
        <div className="row g-4">
          <div className="col-12 col-lg-8">
            <div className="hod-card h-100 mb-0">
              <div className="hod-card-header bg-light">
                <h5 className="hod-card-title mb-0">Course Syllabus Progress vs Milestone Target</h5>
              </div>
              <div className="hod-card-body" style={{ height: '360px' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={syllabusProgressData} layout="vertical" margin={{ top: 20, right: 30, left: 40, bottom: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" domain={[0, 100]} />
                    <YAxis dataKey="course" type="category" width={140} />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="covered" fill="#10b981" name="Actual Syllabus Covered %" />
                    <Bar dataKey="target" fill="#94a3b8" name="Curriculum Benchmark Target %" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div className="col-12 col-lg-4">
            <div className="hod-card h-100 mb-0">
              <div className="hod-card-header bg-light">
                <h5 className="hod-card-title mb-0">Workload Summary</h5>
              </div>
              <div className="hod-card-body">
                <div className="table-responsive">
                  <table className="table table-sm table-hover align-middle">
                    <thead className="table-light small">
                      <tr>
                        <th>Faculty</th>
                        <th>Load</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {facultyList.map(f => (
                        <tr key={f.id}>
                          <td className="small fw-semibold">{f.name.split(' ').slice(0, 2).join(' ')}</td>
                          <td className="small">{f.workloadHours}/{f.maxWorkload}</td>
                          <td>
                            <span className={`badge ${f.workloadHours >= f.maxWorkload ? 'bg-danger' : 'bg-success'}`}>
                              {f.workloadHours >= f.maxWorkload ? 'Maxed' : 'Optimal'}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* REPORT VIEW 3: AT-RISK METRICS */}
      {reportType === 'atrisk' && (
        <div className="row g-4">
          <div className="col-12 col-lg-6">
            <div className="hod-card h-100 mb-0">
              <div className="hod-card-header bg-light">
                <h5 className="hod-card-title mb-0">Department Academic Risk Distribution</h5>
              </div>
              <div className="hod-card-body d-flex flex-column align-items-center" style={{ height: '360px' }}>
                <ResponsiveContainer width="100%" height="80%">
                  <PieChart>
                    <Pie
                      data={riskDistributionData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {riskDistributionData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="d-flex flex-wrap justify-content-center gap-3 small">
                  {riskDistributionData.map((item, idx) => (
                    <div key={idx} className="d-flex align-items-center gap-1">
                      <span style={{ width: '10px', height: '10px', backgroundColor: item.color, display: 'inline-block', borderRadius: '50%' }}></span>
                      <span>{item.name}: <strong>{item.value}</strong></span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="col-12 col-lg-6">
            <div className="hod-card h-100 mb-0">
              <div className="hod-card-header bg-light">
                <h5 className="hod-card-title mb-0">Action Plan for At-Risk Students</h5>
              </div>
              <div className="hod-card-body">
                <div className="p-3 border rounded-3 bg-light mb-3">
                  <h6 className="fw-bold mb-1">1. Remedial Coaching & Peer Tutoring</h6>
                  <p className="small text-muted mb-0">
                    Mandatory evening batches scheduled for CS402 (Algorithms) and CS404 (OS). Class advisors will verify attendance daily.
                  </p>
                </div>

                <div className="p-3 border rounded-3 bg-light mb-3">
                  <h6 className="fw-bold mb-1">2. Mentorship Interventions</h6>
                  <p className="small text-muted mb-0">
                    Faculty mentors to submit weekly progress log for 14 critical students directly to the HOD office.
                  </p>
                </div>

                <div className="p-3 border rounded-3 bg-light">
                  <h6 className="fw-bold mb-1">3. Autonomous Exam Eligibility Warning</h6>
                  <p className="small text-muted mb-0">
                    Students failing to attain 75% overall (or 65% with approved medical condonation) will be detained as per Autonomous Academic Regulations.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
