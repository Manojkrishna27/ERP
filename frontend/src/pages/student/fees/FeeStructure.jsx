
import { useState } from "react";
import {
  BookOpen,
  Download,
  Receipt,
  CheckCircle,
  Clock,
  Wallet,
} from "lucide-react";
import "./FeeStructure.css";

const feeItems = [
  { name: "Tuition Fee", amount: 75000 },
  { name: "University Examination Fee", amount: 5000 },
  { name: "Laboratory Fee", amount: 12000 },
  { name: "Library Fee", amount: 3000 },
  { name: "Development Fee", amount: 10000 },
  { name: "Other Academic Charges", amount: 5000 },
];

const payments = [
  {
    id: "TXN2026-001",
    date: "15 Nov 2026",
    semester: "Semester 5",
    amount: 85000,
    method: "Online Payment",
    status: "Paid",
  },
  {
    id: "TXN2026-002",
    date: "10 Jun 2026",
    semester: "Semester 4",
    amount: 40000,
    method: "Bank Transfer",
    status: "Paid",
  },
];

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

function FeeStructure() {
  const [selectedSemester, setSelectedSemester] = useState("Semester 5");

  const totalFees = feeItems.reduce((total, item) => total + item.amount, 0);

  const handleReceipt = (payment) => {
    const content = [
      "SRI VENKATESWARA ENGINEERING COLLEGE",
      "FEE PAYMENT RECEIPT",
      "-----------------------------------",
      `Transaction ID: ${payment.id}`,
      `Date: ${payment.date}`,
      `Semester: ${payment.semester}`,
      `Payment Method: ${payment.method}`,
      `Amount Paid: ${formatCurrency(payment.amount)}`,
      `Status: ${payment.status}`,
      "-----------------------------------",
      "This is a sample demonstration receipt.",
    ].join("\n");

    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `${payment.id}-receipt.txt`;
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="fee-structure">
      <div className="fee-section-heading">
        <div>
          <h2>Fee Structure & History</h2>
          <p>View your semester fee details and previous payments.</p>
        </div>

        <div className="semester-select">
          <label htmlFor="semester">Select Semester</label>
          <select
            id="semester"
            value={selectedSemester}
            onChange={(e) => setSelectedSemester(e.target.value)}
          >
            <option>Semester 5</option>
            <option>Semester 4</option>
            <option>Semester 3</option>
            <option>Semester 2</option>
            <option>Semester 1</option>
          </select>
        </div>
      </div>

      <div className="fee-structure-summary">
        <div className="fee-summary-card">
          <span className="fee-icon"><BookOpen /></span>
          <p>Total Semester Fee</p>
          <h3>{formatCurrency(totalFees)}</h3>
        </div>

        <div className="fee-summary-card">
          <span className="fee-icon paid"><CheckCircle /></span>
          <p>Amount Paid</p>
          <h3>{formatCurrency(85000)}</h3>
        </div>

        <div className="fee-summary-card">
          <span className="fee-icon pending"><Clock /></span>
          <p>Pending Amount</p>
          <h3>{formatCurrency(Math.max(totalFees - 85000, 0))}</h3>
        </div>
      </div>

      <div className="fee-detail-card">
        <div className="fee-card-heading">
          <div>
            <h3>Semester Fee Breakdown</h3>
            <p>Detailed list of academic charges</p>
          </div>
          <Wallet size={22} />
        </div>

        <div className="fee-table-wrapper">
          <table className="fee-table">
            <thead>
              <tr>
                <th>Fee Description</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {feeItems.map((item) => (
                <tr key={item.name}>
                  <td>{item.name}</td>
                  <td>{formatCurrency(item.amount)}</td>
                  <td><span className="fee-paid-badge">Included</span></td>
                </tr>
              ))}
            </tbody>

            <tfoot>
              <tr>
                <td>Total</td>
                <td>{formatCurrency(totalFees)}</td>
                <td></td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      <div className="fee-detail-card">
        <div className="fee-card-heading">
          <div>
            <h3>Payment History</h3>
            <p>Your previous fee transactions</p>
          </div>
          <Receipt size={22} />
        </div>

        <div className="fee-table-wrapper">
          <table className="fee-table">
            <thead>
              <tr>
                <th>Transaction ID</th>
                <th>Date</th>
                <th>Semester</th>
                <th>Amount</th>
                <th>Method</th>
                <th>Status</th>
                <th>Receipt</th>
              </tr>
            </thead>

            <tbody>
              {payments.map((payment) => (
                <tr key={payment.id}>
                  <td>{payment.id}</td>
                  <td>{payment.date}</td>
                  <td>{payment.semester}</td>
                  <td>{formatCurrency(payment.amount)}</td>
                  <td>{payment.method}</td>
                  <td><span className="fee-paid-badge">Paid</span></td>
                  <td>
                    <button
                      className="receipt-download-btn"
                      onClick={() => handleReceipt(payment)}
                    >
                      <Download size={15} /> Receipt
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default FeeStructure;
