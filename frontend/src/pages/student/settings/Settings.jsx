
import { useState } from "react";
import {
  User,
  LockKeyhole,
  Bell,
  ShieldCheck,
  Palette,
  Save,
  Eye,
  EyeOff,
  LogOut,
  CheckCircle,
} from "lucide-react";

import "./Settings.css";

const settingModules = [
  { id: "profile", title: "Account Profile", icon: User },
  { id: "password", title: "Change Password", icon: LockKeyhole },
  { id: "notifications", title: "Notifications", icon: Bell },
  { id: "privacy", title: "Privacy & Security", icon: ShieldCheck },
  { id: "preferences", title: "Preferences", icon: Palette },
];

function Settings() {
  const [activeTab, setActiveTab] = useState("profile");
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [savedMessage, setSavedMessage] = useState("");

  const [profile, setProfile] = useState({
    name: "Student Name",
    email: "student@college.edu",
    phone: "9876543210",
    department: "Computer Science and Engineering",
    rollNumber: "22CSE001",
  });

  const [password, setPassword] = useState({
    current: "",
    newPassword: "",
    confirm: "",
  });

  const [notifications, setNotifications] = useState({
    announcements: true,
    assignments: true,
    attendance: true,
    fees: true,
    events: false,
    email: true,
    sms: false,
    push: true,
  });

  const [privacy, setPrivacy] = useState({
    profileVisibility: true,
    loginAlerts: true,
    twoFactor: false,
  });

  const [preferences, setPreferences] = useState({
    theme: "Light",
    language: "English",
    dateFormat: "DD/MM/YYYY",
  });

  const showSaved = (message) => {
    setSavedMessage(message);
    setTimeout(() => setSavedMessage(""), 3000);
  };

  const toggleNotification = (key) => {
    setNotifications((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const togglePrivacy = (key) => {
    setPrivacy((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const renderContent = () => {
    switch (activeTab) {
      case "profile":
        return (
          <div className="settings-content">
            <h2>Account Profile</h2>
            <p className="settings-description">
              View and update your personal account information.
            </p>

            <div className="settings-profile-avatar">
              <div className="settings-avatar">S</div>
              <div>
                <h3>{profile.name}</h3>
                <p>Student Account</p>
              </div>
            </div>

            <form
              className="settings-form"
              onSubmit={(e) => {
                e.preventDefault();
                showSaved("Profile updated successfully!");
              }}
            >
              <div className="settings-form-grid">
                <div className="settings-field">
                  <label>Full Name</label>
                  <input
                    value={profile.name}
                    onChange={(e) =>
                      setProfile({ ...profile, name: e.target.value })
                    }
                    required
                  />
                </div>

                <div className="settings-field">
                  <label>Email Address</label>
                  <input
                    type="email"
                    value={profile.email}
                    onChange={(e) =>
                      setProfile({ ...profile, email: e.target.value })
                    }
                    required
                  />
                </div>

                <div className="settings-field">
                  <label>Phone Number</label>
                  <input
                    value={profile.phone}
                    onChange={(e) =>
                      setProfile({ ...profile, phone: e.target.value })
                    }
                    required
                  />
                </div>

                <div className="settings-field">
                  <label>Department</label>
                  <input value={profile.department} disabled />
                </div>

                <div className="settings-field">
                  <label>Roll Number</label>
                  <input value={profile.rollNumber} disabled />
                </div>
              </div>

              <button className="settings-save-button" type="submit">
                <Save size={17} /> Save Profile
              </button>
            </form>
          </div>
        );

      case "password":
        return (
          <div className="settings-content">
            <h2>Change Password</h2>
            <p className="settings-description">
              Update your password to keep your account secure.
            </p>

            <form
              className="settings-form settings-password-form"
              onSubmit={(e) => {
                e.preventDefault();

                if (password.newPassword.length < 8) {
                  alert("New password must contain at least 8 characters.");
                  return;
                }

                if (password.newPassword !== password.confirm) {
                  alert("New password and confirm password do not match.");
                  return;
                }

                showSaved("Password form validated successfully.");
                setPassword({
                  current: "",
                  newPassword: "",
                  confirm: "",
                });
              }}
            >
              <div className="settings-field">
                <label>Current Password</label>
                <div className="settings-password-input">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password.current}
                    onChange={(e) =>
                      setPassword({ ...password, current: e.target.value })
                    }
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label="Toggle current password visibility"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div className="settings-field">
                <label>New Password</label>
                <div className="settings-password-input">
                  <input
                    type={showNewPassword ? "text" : "password"}
                    value={password.newPassword}
                    onChange={(e) =>
                      setPassword({ ...password, newPassword: e.target.value })
                    }
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    aria-label="Toggle new password visibility"
                  >
                    {showNewPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div className="settings-field">
                <label>Confirm New Password</label>
                <input
                  type="password"
                  value={password.confirm}
                  onChange={(e) =>
                    setPassword({ ...password, confirm: e.target.value })
                  }
                  required
                />
              </div>

              <p className="settings-hint">
                Use at least 8 characters for your new password.
              </p>

              <button className="settings-save-button" type="submit">
                <LockKeyhole size={17} /> Update Password
              </button>
            </form>
          </div>
        );

      case "notifications":
        return (
          <div className="settings-content">
            <h2>Notification Settings</h2>
            <p className="settings-description">
              Choose which notifications you want to receive.
            </p>

            <h3 className="settings-section-heading">Notification Categories</h3>

            {[
              ["announcements", "College Announcements"],
              ["assignments", "Assignments and Examinations"],
              ["attendance", "Attendance Alerts"],
              ["fees", "Fee Reminders"],
              ["events", "Campus Events and Activities"],
            ].map(([key, label]) => (
              <div className="settings-toggle-row" key={key}>
                <span>{label}</span>
                <button
                  type="button"
                  className={`settings-switch ${notifications[key] ? "active" : ""}`}
                  onClick={() => toggleNotification(key)}
                  aria-pressed={notifications[key]}
                  aria-label={`Toggle ${label}`}
                >
                  <span />
                </button>
              </div>
            ))}

            <h3 className="settings-section-heading">Delivery Methods</h3>

            {[
              ["email", "Email Notifications"],
              ["sms", "SMS Notifications"],
              ["push", "Push Notifications"],
            ].map(([key, label]) => (
              <div className="settings-toggle-row" key={key}>
                <span>{label}</span>
                <button
                  type="button"
                  className={`settings-switch ${notifications[key] ? "active" : ""}`}
                  onClick={() => toggleNotification(key)}
                  aria-pressed={notifications[key]}
                  aria-label={`Toggle ${label}`}
                >
                  <span />
                </button>
              </div>
            ))}

            <button
              className="settings-save-button"
              onClick={() => showSaved("Notification preferences saved!")}
            >
              <Save size={17} /> Save Preferences
            </button>
          </div>
        );

      case "privacy":
        return (
          <div className="settings-content">
            <h2>Privacy & Security</h2>
            <p className="settings-description">
              Manage your account privacy and security preferences.
            </p>

            {[
              ["profileVisibility", "Profile Visibility", "Allow authorized college users to view your profile."],
              ["loginAlerts", "Login Alerts", "Receive alerts when your account is accessed."],
              ["twoFactor", "Two-Factor Authentication", "Add an extra verification step when signing in."],
            ].map(([key, title, description]) => (
              <div className="settings-security-row" key={key}>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
                <button
                  type="button"
                  className={`settings-switch ${privacy[key] ? "active" : ""}`}
                  onClick={() => togglePrivacy(key)}
                  aria-pressed={privacy[key]}
                  aria-label={`Toggle ${title}`}
                >
                  <span />
                </button>
              </div>
            ))}

            <button
              className="settings-save-button"
              onClick={() => showSaved("Security preferences saved!")}
            >
              <ShieldCheck size={17} /> Save Security Settings
            </button>
          </div>
        );

      case "preferences":
        return (
          <div className="settings-content">
            <h2>Application Preferences</h2>
            <p className="settings-description">
              Customize your student portal experience.
            </p>

            <form
              className="settings-form"
              onSubmit={(e) => {
                e.preventDefault();
                showSaved("Application preferences saved!");
              }}
            >
              <div className="settings-field">
                <label>Theme</label>
                <select
                  value={preferences.theme}
                  onChange={(e) =>
                    setPreferences({ ...preferences, theme: e.target.value })
                  }
                >
                  <option>Light</option>
                  <option>Dark</option>
                  <option>System Default</option>
                </select>
              </div>

              <div className="settings-field">
                <label>Language</label>
                <select
                  value={preferences.language}
                  onChange={(e) =>
                    setPreferences({ ...preferences, language: e.target.value })
                  }
                >
                  <option>English</option>
                  <option>Tamil</option>
                  <option>Hindi</option>
                </select>
              </div>

              <div className="settings-field">
                <label>Date Format</label>
                <select
                  value={preferences.dateFormat}
                  onChange={(e) =>
                    setPreferences({ ...preferences, dateFormat: e.target.value })
                  }
                >
                  <option>DD/MM/YYYY</option>
                  <option>MM/DD/YYYY</option>
                  <option>YYYY-MM-DD</option>
                </select>
              </div>

              <button className="settings-save-button" type="submit">
                <Save size={17} /> Save Preferences
              </button>
            </form>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="settings-page">
      <div className="settings-header">
        <div>
          <span>STUDENT PORTAL</span>
          <h1>Settings</h1>
          <p>Manage your account, preferences and security.</p>
        </div>
      </div>

      <div className="settings-layout">
        <aside className="settings-sidebar">
          <h3>Settings Menu</h3>

          {settingModules.map((module) => {
            const Icon = module.icon;

            return (
              <button
                key={module.id}
                className={`settings-menu-item ${
                  activeTab === module.id ? "selected" : ""
                }`}
                onClick={() => {
                  setActiveTab(module.id);
                  setSavedMessage("");
                }}
              >
                <Icon size={19} />
                {module.title}
              </button>
            );
          })}
        </aside>

        <main className="settings-main">
          {savedMessage && (
            <div className="settings-success-message">
              <CheckCircle size={18} />
              {savedMessage}
            </div>
          )}

          {renderContent()}

          <button
            className="settings-logout-button"
            onClick={() => {
              if (window.confirm("Are you sure you want to log out?")) {
                window.location.href = "/";
              }
            }}
          >
            <LogOut size={17} /> Logout
          </button>
        </main>
      </div>
    </div>
  );
}

export default Settings;
