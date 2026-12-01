
import {
  Bus,
  BedDouble,
  Utensils,
  Receipt,
  CalendarDays,
  IndianRupee,
  CheckCircle,
  Clock,
  Building2,
} from "lucide-react";
import "./ServiceCharges.css";

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

const services = [
  {
    id: 1,
    name: "Hostel Accommodation",
    category: "Hostel",
    description: "Hostel room accommodation charges",
    amount: 35000,
    dueDate: "15 Dec 2026",
    status: "Paid",
    icon: BedDouble,
  },
  {
    id: 2,
    name: "College Bus Transport",
    category: "Transport",
    description: "College bus transportation charges",
    amount: 18000,
    dueDate: "20 Dec 2026",
    status: "Pending",
    icon: Bus,
  },
  {
    id: 3,
    name: "Mess Charges",
    category: "Hostel",
    description: "Monthly food and mess charges",
    amount: 12000,
    dueDate: "10 Dec 2026",
    status: "Pending",
    icon: Utensils,
  },
  {
    id: 4,
    name: "Other Service Charges",
    category: "Other",
    description: "Additional campus service charges",
    amount: 2000,
    dueDate: "25 Dec 2026",
    status: "Paid",
    icon: Building2,
  },
];

function ServiceCharges() {
  const totalCharges = services.reduce(
    (total, item) => total + item.amount,
    0
  );

  const paidAmount = services
    .filter((item) => item.status === "Paid")
    .reduce((total, item) => total + item.amount, 0);

  const pendingAmount = totalCharges - paidAmount;

  

  return (
    <div className="service-charges-page">
      <div className="service-heading">
        <div>
          <h2>Hostel, Transport & Other Charges</h2>
          <p>View your additional campus service charges and payment details.</p>
        </div>
        <Receipt size={34} />
      </div>

      <div className="service-summary-grid">
        <div className="service-summary-card">
          <span className="service-summary-icon">
            <IndianRupee />
          </span>
          <p>Total Service Charges</p>
          <h3>{formatCurrency(totalCharges)}</h3>
        </div>

        <div className="service-summary-card">
          <span className="service-summary-icon paid">
            <CheckCircle />
          </span>
          <p>Paid Amount</p>
          <h3>{formatCurrency(paidAmount)}</h3>
        </div>

        <div className="service-summary-card">
          <span className="service-summary-icon pending">
            <Clock />
          </span>
          <p>Pending Amount</p>
          <h3>{formatCurrency(pendingAmount)}</h3>
        </div>
      </div>

      <div className="service-progress-card">
        <div className="service-progress-heading">
          <div>
            <h3>Service Fee Payment Progress</h3>
            <p>Your additional service charge payment overview.</p>
          </div>
          <strong>
            {Math.round((paidAmount / totalCharges) * 100)}%
          </strong>
        </div>

        <div className="service-progress-track">
          <div
            className="service-progress-fill"
            style={{
              width: `${(paidAmount / totalCharges) * 100}%`,
            }}
          />
        </div>

        <div className="service-progress-labels">
          <span>{formatCurrency(paidAmount)} Paid</span>
          <span>{formatCurrency(pendingAmount)} Pending</span>
        </div>
      </div>

      <div className="service-list-card">
        <div className="service-card-heading">
          <div>
            <h3>Service Charge Details</h3>
            <p>Breakdown of your hostel, transport and other charges.</p>
          </div>
          <Receipt size={22} />
        </div>

        <div className="service-table-wrapper">
          <table className="service-table">
            <thead>
              <tr>
                <th>Service</th>
                <th>Category</th>
                <th>Amount</th>
                <th>Due Date</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {services.map((item) => {
                const Icon = item.icon;

                return (
                  <tr key={item.id}>
                    <td>
                      <div className="service-name-cell">
                        <span><Icon size={19} /></span>
                        <div>
                          <strong>{item.name}</strong>
                          <small>{item.description}</small>
                        </div>
                      </div>
                    </td>
                    <td>{item.category}</td>
                    <td>{formatCurrency(item.amount)}</td>
                    <td>{item.dueDate}</td>
                    <td>
                      <span
                        className={`service-status ${
                          item.status.toLowerCase()
                        }`}
                      >
                        {item.status === "Paid" ? (
                          <CheckCircle size={14} />
                        ) : (
                          <Clock size={14} />
                        )}
                        {item.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>

            <tfoot>
              <tr>
                <td colSpan="2">Total</td>
                <td>{formatCurrency(totalCharges)}</td>
                <td colSpan="2"></td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      <div className="service-information-grid">
        <div className="service-information-card">
          <span><BedDouble /></span>
          <h3>Hostel Services</h3>
          <p>
            Accommodation, room facilities and mess charges.
            Contact the hostel office for service-related queries.
          </p>
        </div>

        <div className="service-information-card">
          <span><Bus /></span>
          <h3>Transport Services</h3>
          <p>
            College bus fees and transportation-related charges.
            Contact the transport department for route details.
          </p>
        </div>

        <div className="service-information-card">
          <span><Building2 /></span>
          <h3>Other Campus Services</h3>
          <p>
            Additional approved campus services and related charges.
            Contact the accounts department for clarification.
          </p>
        </div>
      </div>

      <div className="service-note">
        <CalendarDays size={21} />
        <div>
          <strong>Payment Reminder</strong>
          <p>
            Please check your pending service charges and complete
            payments before the respective due dates.
          </p>
        </div>
      </div>
    </div>
  );
}

export default ServiceCharges;
