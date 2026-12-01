
import {
  AlertCircle,
  CalendarDays,
  Clock,
  IndianRupee,
  CheckCircle,
  AlertTriangle,
} from "lucide-react";
import "./DuesAndFines.css";

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

const dues = [
  {
    id: 1,
    name: "Tuition Fee",
    semester: "Semester 5",
    amount: 30000,
    dueDate: "15 Dec 2026",
    status: "Upcoming",
    fine: 0,
  },
  {
    id: 2,
    name: "Examination Fee",
    semester: "Semester 5",
    amount: 5000,
    dueDate: "05 Dec 2026",
    status: "Upcoming",
    fine: 0,
  },
  {
    id: 3,
    name: "Library Fee",
    semester: "Semester 5",
    amount: 2000,
    dueDate: "20 Nov 2026",
    status: "Overdue",
    fine: 200,
  },
  {
    id: 4,
    name: "Laboratory Fee",
    semester: "Semester 5",
    amount: 3000,
    dueDate: "25 Dec 2026",
    status: "Upcoming",
    fine: 0,
  },
];

function DuesAndFines() {
  const totalDue = dues.reduce((sum, item) => sum + item.amount, 0);
  const totalFine = dues.reduce((sum, item) => sum + item.fine, 0);
  const overdueCount = dues.filter(
    (item) => item.status === "Overdue"
  ).length;

  return (
    <div className="dues-page">
      <div className="dues-heading">
        <div>
          <h2>Outstanding Dues & Fines</h2>
          <p>Track pending fees, payment deadlines and late payment fines.</p>
        </div>
      </div>

      <div className="dues-summary-grid">
        <div className="dues-summary-card">
          <span className="dues-icon">
            <IndianRupee />
          </span>
          <p>Total Outstanding</p>
          <h3>{formatCurrency(totalDue)}</h3>
          <small>Pending fee amount</small>
        </div>

        <div className="dues-summary-card">
          <span className="dues-icon overdue-icon">
            <AlertTriangle />
          </span>
          <p>Overdue Payments</p>
          <h3>{overdueCount}</h3>
          <small>Payments past their due date</small>
        </div>

        <div className="dues-summary-card">
          <span className="dues-icon fine-icon">
            <AlertCircle />
          </span>
          <p>Total Late Fine</p>
          <h3>{formatCurrency(totalFine)}</h3>
          <small>Sample fine amount</small>
        </div>
      </div>

      {overdueCount > 0 && (
        <div className="dues-alert">
          <AlertTriangle size={22} />
          <div>
            <strong>Overdue Payment Alert</strong>
            <p>
              You have {overdueCount} overdue payment. Please check the
              details and contact the accounts department if needed.
            </p>
          </div>
        </div>
      )}

      <div className="dues-detail-card">
        <div className="dues-card-heading">
          <div>
            <h3>Pending Fee Details</h3>
            <p>Breakdown of your outstanding fee payments.</p>
          </div>
          <CalendarDays size={23} />
        </div>

        <div className="dues-table-wrapper">
          <table className="dues-table">
            <thead>
              <tr>
                <th>Fee Description</th>
                <th>Semester</th>
                <th>Amount</th>
                <th>Due Date</th>
                <th>Late Fine</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {dues.map((item) => (
                <tr key={item.id}>
                  <td>{item.name}</td>
                  <td>{item.semester}</td>
                  <td>{formatCurrency(item.amount)}</td>
                  <td>{item.dueDate}</td>
                  <td>{formatCurrency(item.fine)}</td>
                  <td>
                    <span
                      className={
                        item.status === "Overdue"
                          ? "dues-status overdue"
                          : "dues-status upcoming"
                      }
                    >
                      {item.status === "Overdue" ? (
                        <AlertCircle size={13} />
                      ) : (
                        <Clock size={13} />
                      )}
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>

            <tfoot>
              <tr>
                <td colSpan="2">Total</td>
                <td>{formatCurrency(totalDue)}</td>
                <td></td>
                <td>{formatCurrency(totalFine)}</td>
                <td></td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      <div className="dues-information-grid">
        <div className="dues-info-card">
          <span className="dues-info-icon">
            <CalendarDays />
          </span>
          <h3>Upcoming Payments</h3>
          <p>
            Check your payment deadlines regularly to avoid late fees.
            Make payments before the due date.
          </p>
        </div>

        <div className="dues-info-card">
          <span className="dues-info-icon fine">
            <AlertCircle />
          </span>
          <h3>Late Payment Fines</h3>
          <p>
            Additional charges may apply when fees are not paid within
            the permitted payment period.
          </p>
        </div>

        <div className="dues-info-card">
          <span className="dues-info-icon paid">
            <CheckCircle />
          </span>
          <h3>Payment Assistance</h3>
          <p>
            Contact the college accounts department for clarification
            about dues, fines or payment records.
          </p>
        </div>
      </div>
    </div>
  );
}

export default DuesAndFines;
