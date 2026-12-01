
import { useState } from "react";
import {
  CreditCard,
  Wallet,
  Building2,
  ShieldCheck,
  CheckCircle,
  Clock,
  Receipt,
} from "lucide-react";
import "./FeePayment.css";

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

function FeePayment() {
  const [category, setCategory] = useState("Tuition Fee");
  const [amount, setAmount] = useState("40000");
  const [method, setMethod] = useState("UPI");
  const [paymentStatus, setPaymentStatus] = useState("pending");
  const [transactionId, setTransactionId] = useState("");

  const outstandingAmount = 40000;

  const handlePayment = (e) => {
    e.preventDefault();

    const enteredAmount = Number(amount);

    if (!enteredAmount || enteredAmount <= 0) {
      alert("Please enter a valid payment amount.");
      return;
    }

    if (enteredAmount > outstandingAmount) {
      alert("Payment amount cannot exceed the outstanding amount.");
      return;
    }

    const demoTransactionId = `DEMO${Date.now()}`;

    setTransactionId(demoTransactionId);
    setPaymentStatus("success");
  };

  const resetPayment = () => {
    setPaymentStatus("pending");
    setAmount("40000");
    setTransactionId("");
  };

  if (paymentStatus === "success") {
    return (
      <div className="payment-success-page">
        <div className="payment-success-card">
          <span className="payment-success-icon">
            <CheckCircle size={45} />
          </span>

          <h2>Payment Submitted Successfully!</h2>
          <p>Your demo payment has been recorded on this screen.</p>

          <div className="payment-success-details">
            <div>
              <span>Transaction ID</span>
              <strong>{transactionId}</strong>
            </div>
            <div>
              <span>Payment Amount</span>
              <strong>{formatCurrency(Number(amount))}</strong>
            </div>
            <div>
              <span>Payment Method</span>
              <strong>{method}</strong>
            </div>
            <div>
              <span>Fee Category</span>
              <strong>{category}</strong>
            </div>
            <div>
              <span>Status</span>
              <strong className="success-status">Demo Successful</strong>
            </div>
          </div>

          <button className="payment-again-btn" onClick={resetPayment}>
            Make Another Payment
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="online-payment">
      <div className="payment-heading">
        <div>
          <h2>Online Fee Payment</h2>
          <p>Pay your college fees through the student portal.</p>
        </div>
        <span className="secure-payment-label">
          <ShieldCheck size={17} /> Secure Payment
        </span>
      </div>

      <div className="payment-overview">
        <div className="payment-overview-card">
          <span className="payment-overview-icon">
            <Wallet />
          </span>
          <p>Total Outstanding</p>
          <h2>{formatCurrency(outstandingAmount)}</h2>
          <small>Current pending fee</small>
        </div>

        <div className="payment-overview-card">
          <span className="payment-overview-icon">
            <Clock />
          </span>
          <p>Payment Due Date</p>
          <h2>15 Dec 2026</h2>
          <small>Please pay before the due date</small>
        </div>
      </div>

      <div className="payment-content">
        <form className="payment-form-card" onSubmit={handlePayment}>
          <h3>Payment Details</h3>
          <p className="payment-description">
            Enter the details below to continue.
          </p>

          <div className="payment-field">
            <label>Fee Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option>Tuition Fee</option>
              <option>Examination Fee</option>
              <option>Laboratory Fee</option>
              <option>Library Fee</option>
              <option>Other Academic Charges</option>
            </select>
          </div>

          <div className="payment-field">
            <label>Payment Amount (₹)</label>
            <input
              type="number"
              min="1"
              max={outstandingAmount}
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Enter amount"
              required
            />
            <small>Maximum payable amount: {formatCurrency(outstandingAmount)}</small>
          </div>

          <div className="payment-field">
            <label>Select Payment Method</label>

            <div className="payment-method-options">
              <label className={method === "UPI" ? "selected" : ""}>
                <input
                  type="radio"
                  name="paymentMethod"
                  value="UPI"
                  checked={method === "UPI"}
                  onChange={(e) => setMethod(e.target.value)}
                />
                <Wallet size={22} />
                <span>UPI</span>
              </label>

              <label className={method === "Card" ? "selected" : ""}>
                <input
                  type="radio"
                  name="paymentMethod"
                  value="Card"
                  checked={method === "Card"}
                  onChange={(e) => setMethod(e.target.value)}
                />
                <CreditCard size={22} />
                <span>Debit / Credit Card</span>
              </label>

              <label className={method === "Net Banking" ? "selected" : ""}>
                <input
                  type="radio"
                  name="paymentMethod"
                  value="Net Banking"
                  checked={method === "Net Banking"}
                  onChange={(e) => setMethod(e.target.value)}
                />
                <Building2 size={22} />
                <span>Net Banking</span>
              </label>
            </div>
          </div>

          <div className="payment-total">
            <span>Total Payable</span>
            <strong>{formatCurrency(Number(amount) || 0)}</strong>
          </div>

          <button type="submit" className="proceed-payment-btn">
            <CreditCard size={18} />
            Proceed to Payment
          </button>

          <p className="payment-demo-note">
            Demo only: No real money will be transferred.
          </p>
        </form>

        <div className="payment-side-card">
          <div className="payment-side-icon">
            <ShieldCheck size={30} />
          </div>
          <h3>Payment Information</h3>
          <ul>
            <li>Verify the fee category before payment.</li>
            <li>Check the amount before proceeding.</li>
            <li>Keep your transaction details for reference.</li>
            <li>Official receipts will be available after gateway integration.</li>
          </ul>

          <div className="payment-help">
            <Receipt size={20} />
            <div>
              <strong>Need payment assistance?</strong>
              <p>Contact the college accounts department.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FeePayment;
