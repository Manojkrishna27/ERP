
import collegeLogo from "../../assets/images/college-logo.png";
import campusBuilding from "../../assets/images/campus-building.jpg";

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash, FaArrowRight } from "react-icons/fa";
import "./Login.css";

const demoUsers = [
  {
    email: "student@svec.edu.in",
    password: "Student@123",
    role: "Student",
    dashboard: "/student/dashboard",
  },
  {
    email: "faculty@svec.edu.in",
    password: "Faculty@123",
    role: "Faculty",
    dashboard: "/faculty/dashboard",
  },
  {
    email: "hod@svec.edu.in",
    password: "HOD@123",
    role: "HOD",
    dashboard: "/hod/dashboard",
  },
  {
    email: "vp@svec.edu.in",
    password: "VP@123",
    role: "Vice Principal",
    dashboard: "/vp/dashboard",
  },
  {
    email: "admin@svec.edu.in",
    password: "Admin@123",
    role: "Admin",
    dashboard: "/admin/dashboard",
  },
];

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (event) => {
    event.preventDefault();

    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Please enter your email and password.");
      return;
    }

    const user = demoUsers.find(
      (account) =>
        account.email.toLowerCase() === email.trim().toLowerCase() &&
        account.password === password
    );

    if (!user) {
      setError("Invalid email or password. Please try again.");
      return;
    }

    // Store demo login information
    const loginData = {
      email: user.email,
      role: user.role,
    };

    if (rememberMe) {
      localStorage.setItem("demoUser", JSON.stringify(loginData));
    } else {
      sessionStorage.setItem("demoUser", JSON.stringify(loginData));
    }

    // Redirect according to user role
    navigate(user.dashboard);
  };

  return (
    <main className="login-page">

      {/* LEFT BRANDING PANEL */}
      <section className="brand-panel">
        <div className="brand-content">
          <img
            src={collegeLogo}
            alt="College logo"
            className="college-logo"
          />

          <h1 className="college-name">
            Sri Venkateswara
            <span>Engineering College</span>
          </h1>

          <div className="gold-divider">
            <span />
            <i />
            <span />
          </div>
        </div>

        <div className="campus-image">
          <img
            src={campusBuilding}
            alt="College campus"
          />
        </div>

        <div className="wave-decoration">
          <div className="gold-wave" />
          <div className="navy-wave" />
        </div>
      </section>

      {/* RIGHT LOGIN PANEL */}
      <section className="portal-panel">
        <div className="portal-container">
          <div className="login-card">

            <header className="portal-header">
              <p className="eyebrow">
                INSTITUTIONAL ACCESS PORTAL
              </p>

              <h2>Welcome Back</h2>

              <p className="portal-subtitle">
                Sign in to access your workspace
              </p>
            </header>

            <div className="card-divider" />

            <form onSubmit={handleLogin}>

              {/* USERNAME */}
              <div className="form-group">
                <label htmlFor="email">
                  USERNAME / INSTITUTIONAL EMAIL
                </label>

                <input
                  id="email"
                  type="text"
                  placeholder="Enter your ID or email address"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError("");
                  }}
                  autoComplete="username"
                />
              </div>

              {/* PASSWORD */}
              <div className="form-group">
                <label htmlFor="password">
                  PASSWORD
                </label>

                <div className="password-input">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setError("");
                    }}
                    autoComplete="current-password"
                  />

                  <button
                    type="button"
                    className="eye-button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>

              {/* REMEMBER ME AND FORGOT PASSWORD */}
              <div className="login-options">
                <label className="remember-option">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />
                  <span>Remember me</span>
                </label>

                <button
                  type="button"
                  className="forgot-button"
                  onClick={() =>
                    setError(
                      "Password recovery will be available after backend integration."
                    )
                  }
                >
                  Forgot password?
                </button>
              </div>

              {error && (
                <p className="login-message" role="alert">
                  {error}
                </p>
              )}

              {/* SIGN IN BUTTON */}
              <button
                type="submit"
                className="sign-in-button"
              >
                Sign In <FaArrowRight />
              </button>

            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
