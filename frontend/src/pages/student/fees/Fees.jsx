
import { useState } from "react";

import {
  Wallet,
  Receipt,
  CreditCard,
  AlertCircle,
  GraduationCap,
  Bus,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  IndianRupee,
} from "lucide-react";

import FeeStructure from "./FeeStructure";
import FeePayment from "./FeePayment";
import DuesAndFines from "./DuesAndFines";
import Scholarships from "./Scholarships";
import ServiceCharges from "./ServiceCharges";

import "./Fees.css";

const feeModules = [
  {
    id: "structure",
    title: "Fee Structure & History",
    description: "View semester-wise fee details and previous payments.",
    icon: Receipt,
  },
  {
    id: "payment",
    title: "Online Fee Payment",
    description: "Pay your fees and access payment receipts.",
    icon: CreditCard,
  },
  {
    id: "dues",
    title: "Outstanding Dues & Fines",
    description: "Check pending fees, deadlines and late payment fines.",
    icon: AlertCircle,
  },
  {
    id: "scholarships",
    title: "Scholarships & Concessions",
    description: "Track scholarship, concession and refund applications.",
    icon: GraduationCap,
  },
  {
    id: "services",
    title: "Other Service Charges",
    description: "View hostel, transport and other service charges.",
    icon: Bus,
  },
];

function Fees() {
  const [activeModule, setActiveModule] = useState("overview");

  const totalFees = 125000;
  const paidAmount = 85000;
  const pendingAmount = 40000;
  const paymentPercentage = (paidAmount / totalFees) * 100;

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  const renderModule = () => {
    switch (activeModule) {
      case "structure":
        return <FeeStructure />;

      case "payment":
        return <FeePayment />;

      case "dues":
        return <DuesAndFines />;

      case "scholarships":
        return <Scholarships />;

      case "services":
        return <ServiceCharges />;

      default:
        return null;
    }
  };

  return (
    <div className="fees-page">

      {/* Page Header */}
      <div className="fees-header">
        <div>
          <span className="fees-eyebrow">
            STUDENT FINANCIAL MANAGEMENT
          </span>

          <h1>Fees & Finance</h1>

          <p>
            Manage your college fees, payments, outstanding dues
            and financial assistance.
          </p>
        </div>

        <div className="fees-header-icon">
          <Wallet size={30} />
        </div>
      </div>

      {/* Module Navigation */}
      <div className="fees-navigation">

        <button
          className={activeModule === "overview" ? "active" : ""}
          onClick={() => setActiveModule("overview")}
        >
          <Wallet size={17} />
          Fee Overview
        </button>

        {feeModules.map((module) => {
          const Icon = module.icon;

          return (
            <button
              key={module.id}
              className={
                activeModule === module.id ? "active" : ""
              }
              onClick={() => setActiveModule(module.id)}
            >
              <Icon size={17} />
              {module.title}
            </button>
          );
        })}

      </div>

      {/* Overview */}
      {activeModule === "overview" ? (
        <>

          {/* Summary Cards */}
          <div className="fees-summary-grid">

            <div className="fees-summary-card">
              <div className="fees-summary-icon total">
                <IndianRupee size={22} />
              </div>

              <div>
                <span>Total Semester Fees</span>
                <h2>{formatCurrency(totalFees)}</h2>
                <small>Academic year 2026–2027</small>
              </div>
            </div>

            <div className="fees-summary-card">
              <div className="fees-summary-icon paid">
                <CheckCircle2 size={22} />
              </div>

              <div>
                <span>Total Paid</span>
                <h2>{formatCurrency(paidAmount)}</h2>
                <small>Payment completed</small>
              </div>
            </div>

            <div className="fees-summary-card">
              <div className="fees-summary-icon pending">
                <Clock size={22} />
              </div>

              <div>
                <span>Outstanding Amount</span>
                <h2>{formatCurrency(pendingAmount)}</h2>
                <small>Payment pending</small>
              </div>
            </div>

            <div className="fees-summary-card">
              <div className="fees-summary-icon deadline">
                <CalendarDays size={22} />
              </div>

              <div>
                <span>Next Due Date</span>
                <h2>15 Dec 2026</h2>
                <small>Semester fee payment</small>
              </div>
            </div>

          </div>

          {/* Payment Progress */}
          <section className="fees-progress-card">

            <div className="fees-progress-heading">
              <div>
                <h2>Fee Payment Progress</h2>
                <p>Academic year 2026–2027</p>
              </div>

              <strong>{paymentPercentage.toFixed(0)}%</strong>
            </div>

            <div className="fees-progress-track">
              <div
                className="fees-progress-fill"
                style={{ width: `${paymentPercentage}%` }}
              />
            </div>

            <div className="fees-progress-footer">
              <span>
                Paid: {formatCurrency(paidAmount)}
              </span>

              <span>
                Remaining: {formatCurrency(pendingAmount)}
              </span>
            </div>

          </section>

          {/* Outstanding Alert */}
          <section className="fees-due-alert">

            <div className="fees-due-alert-icon">
              <AlertCircle size={22} />
            </div>

            <div className="fees-due-alert-content">
              <h3>Outstanding Fee Payment</h3>

              <p>
                You have {formatCurrency(pendingAmount)} in outstanding
                fees. Please complete payment before the due date.
              </p>
            </div>

            <button onClick={() => setActiveModule("payment")}>
              Pay Now
              <ArrowRight size={16} />
            </button>

          </section>

          {/* Fee Modules */}
          <section className="fees-modules-section">

            <div className="fees-section-heading">
              <div>
                <h2>Fee Management</h2>
                <p>Choose a section to manage your financial details</p>
              </div>
            </div>

            <div className="fees-modules-grid">

              {feeModules.map((module) => {
                const Icon = module.icon;

                return (
                  <button
                    className="fees-module-card"
                    key={module.id}
                    onClick={() => setActiveModule(module.id)}
                  >
                    <div className="fees-module-icon">
                      <Icon size={22} />
                    </div>

                    <div className="fees-module-content">
                      <h3>{module.title}</h3>
                      <p>{module.description}</p>
                    </div>

                    <ArrowRight
                      size={18}
                      className="fees-module-arrow"
                    />
                  </button>
                );
              })}

            </div>

          </section>

          {/* Recent Payment */}
          <section className="fees-recent-payment">

            <div className="fees-section-heading">
              <div>
                <h2>Recent Payment</h2>
                <p>Your latest fee transaction</p>
              </div>

              <button
                onClick={() => setActiveModule("structure")}
              >
                View History
                <ArrowRight size={15} />
              </button>
            </div>

            <div className="fees-payment-row">

              <div className="fees-payment-icon">
                <Receipt size={21} />
              </div>

              <div className="fees-payment-details">
                <strong>Semester Tuition Fee</strong>
                <span>Transaction ID: FEE20261115001</span>
                <small>15 Nov 2026</small>
              </div>

              <div className="fees-payment-amount">
                <strong>{formatCurrency(85000)}</strong>

                <span>
                  <CheckCircle2 size={14} />
                  Paid
                </span>
              </div>

            </div>

          </section>

        </>
      ) : (

        /* Selected Module */
        <div className="fees-submodule">

          <button
            className="fees-back-button"
            onClick={() => setActiveModule("overview")}
          >
            <ArrowRight size={16} />
            Back to Fee Overview
          </button>

          {renderModule()}

        </div>

      )}

    </div>
  );
}

export default Fees;
