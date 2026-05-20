/**
 * @file App.jsx
 * @description Root application component.
 *
 * Responsibilities:
 *  - Authentication state (simulated; swap for real auth context in production)
 *  - Role-based navigation rendering
 *  - Layout shell (sidebar + main content area)
 *
 * Architecture note:
 *  In a production deployment this component would consume an AuthContext
 *  (or a Redux auth slice) and the role would be derived from a JWT claim,
 *  not selected at login. The RBAC nav guard here mirrors the server-side
 *  access control that would exist in a real HIPAA-compliant system.
 */

import { useState, useEffect } from "react";
import { ROLES, ROLE_NAV } from "./constants";
import {
  Overview,
  Patients,
  Users,
  Organizations,
  Reports,
  Settings,
} from "./views";

// ─── Font import ──────────────
const FONT_URL =
  "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@700&display=swap";

// ─── Route → Component map ─────────────────────────────────────────────────
const VIEWS = {
  Overview,
  Patients,
  Users,
  Organizations,
  Reports,
  Settings,
};

// ─── Login ─────────────────────────────────────────────────────────────────

/**
 * Login screen with role selector.
 * The role picker is a portfolio/demo affordance — in production the role
 * is resolved server-side from the authenticated user's record.
 */
function Login({ onLogin }) {
  const [selectedRole, setSelectedRole] = useState("admin");

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f7f7f5",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      <link href={FONT_URL} rel="stylesheet" />

      <div
        style={{
          background: "#fff",
          borderRadius: 20,
          padding: "48px 44px",
          boxShadow: "0 4px 32px rgba(0,0,0,0.07)",
          width: 380,
          border: "1px solid #eee",
        }}
      >
        {/* Branding */}
        <div style={{ marginBottom: 36 }}>
          <div
            style={{
              fontSize: 11,
              letterSpacing: 2,
              color: "#aaa",
              textTransform: "uppercase",
              marginBottom: 8,
            }}
          >
            AMPA Health
          </div>
          <div
            style={{
              fontSize: 26,
              fontWeight: 700,
              color: "#1a1a2e",
              fontFamily: "'Playfair Display', serif",
              lineHeight: 1.2,
            }}
          >
            Admin Portal
          </div>
          <div style={{ fontSize: 13, color: "#aaa", marginTop: 6 }}>
            Secure access · HIPAA compliant
          </div>
        </div>

        {/* Email field */}
        <Field label="Email">
          <input
            defaultValue="admin@ampa.health"
            aria-label="Email address"
            style={inputStyle}
          />
        </Field>

        {/* Password field */}
        <Field label="Password">
          <input
            type="password"
            defaultValue="••••••••"
            aria-label="Password"
            style={inputStyle}
          />
        </Field>

        {/* Role selector — demo only */}
        <div style={{ marginBottom: 28 }}>
          <label style={labelStyle}>
            Sign in as{" "}
            <span style={{ color: "#bbb", fontWeight: 400 }}>(demo)</span>
          </label>
          <div style={{ display: "flex", gap: 8 }}>
            {Object.entries(ROLES).map(([key, { label }]) => (
              <button
                key={key}
                onClick={() => setSelectedRole(key)}
                style={{
                  flex: 1,
                  padding: "9px 0",
                  borderRadius: 10,
                  border: `1px solid ${selectedRole === key ? "#1a1a2e" : "#e5e5e5"}`,
                  background: selectedRole === key ? "#1a1a2e" : "#fff",
                  color: selectedRole === key ? "#fff" : "#555",
                  fontSize: 12,
                  fontWeight: 500,
                  cursor: "pointer",
                  transition: "all 0.15s ease",
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Submit */}
        <button
          onClick={() => onLogin(selectedRole)}
          style={{
            width: "100%",
            padding: 12,
            borderRadius: 10,
            border: "none",
            background: "#1a1a2e",
            color: "#fff",
            fontSize: 14,
            fontWeight: 600,
            cursor: "pointer",
            letterSpacing: 0.3,
          }}
        >
          Sign in →
        </button>

        <p
          style={{
            textAlign: "center",
            marginTop: 16,
            fontSize: 11,
            color: "#bbb",
          }}
        >
          Protected by end-to-end encryption
        </p>
      </div>
    </div>
  );
}

// ─── Shared input primitives ───────────────────────────────────────────────

const labelStyle = {
  fontSize: 11,
  color: "#aaa",
  letterSpacing: 0.5,
  textTransform: "uppercase",
  display: "block",
  marginBottom: 6,
};

const inputStyle = {
  width: "100%",
  padding: "10px 14px",
  borderRadius: 10,
  border: "1px solid #e5e5e5",
  fontSize: 13,
  outline: "none",
  boxSizing: "border-box",
  color: "#1a1a2e",
  fontFamily: "'DM Sans', sans-serif",
};

function Field({ label, children }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <label style={labelStyle}>{label}</label>
      {children}
    </div>
  );
}

// ─── Sidebar ───────────────────────────────────────────────────────────────

function Sidebar({ role, activeView, onNavigate, onLogout }) {
  const navItems = ROLE_NAV[role];
  const { label, initial } = ROLES[role];

  return (
    <aside
      style={{
        width: 220,
        background: "#fff",
        borderRight: "1px solid #eee",
        display: "flex",
        flexDirection: "column",
        padding: "28px 0",
        position: "fixed",
        top: 0,
        left: 0,
        height: "100vh",
      }}
    >
      {/* Logo / product name */}
      <div style={{ padding: "0 24px", marginBottom: 32 }}>
        <div
          style={{
            fontSize: 10,
            letterSpacing: 2,
            color: "#bbb",
            textTransform: "uppercase",
            marginBottom: 4,
          }}
        >
          AMPA Health
        </div>
        <div
          style={{
            fontSize: 16,
            fontWeight: 700,
            color: "#1a1a2e",
            fontFamily: "'Playfair Display', serif",
          }}
        >
          Admin Portal
        </div>
      </div>

      {/* Current user pill */}
      <div style={{ padding: "0 16px", marginBottom: 24 }}>
        <div
          style={{
            background: "#f5f5f5",
            borderRadius: 10,
            padding: "10px 14px",
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: "50%",
              background: "#1a1a2e",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              fontSize: 12,
              fontWeight: 700,
            }}
          >
            {initial}
          </div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, color: "#1a1a2e" }}>
              {label}
            </div>
            <div style={{ fontSize: 10, color: "#aaa" }}>ampa.health</div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav style={{ flex: 1, padding: "0 10px" }} aria-label="Main navigation">
        {navItems.map((item) => {
          const isActive = activeView === item;
          return (
            <button
              key={item}
              onClick={() => onNavigate(item)}
              aria-current={isActive ? "page" : undefined}
              style={{
                width: "100%",
                padding: "10px 14px",
                borderRadius: 10,
                border: "none",
                textAlign: "left",
                cursor: "pointer",
                background: isActive ? "#f0f0ee" : "transparent",
                color: isActive ? "#1a1a2e" : "#888",
                fontSize: 13,
                fontWeight: isActive ? 600 : 400,
                marginBottom: 2,
                display: "flex",
                alignItems: "center",
                gap: 8,
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              <span
                style={{
                  width: 4,
                  height: 4,
                  borderRadius: "50%",
                  background: isActive ? "#1a1a2e" : "transparent",
                  display: "inline-block",
                  flexShrink: 0,
                }}
              />
              {item}
            </button>
          );
        })}
      </nav>

      {/* Sign out */}
      <div style={{ padding: "0 10px" }}>
        <button
          onClick={onLogout}
          style={{
            width: "100%",
            padding: "10px 14px",
            borderRadius: 10,
            border: "none",
            background: "transparent",
            color: "#bbb",
            fontSize: 12,
            cursor: "pointer",
            textAlign: "left",
            fontFamily: "'DM Sans', sans-serif",
          }}
        >
          ← Sign out
        </button>
      </div>
    </aside>
  );
}

// ─── App Root ──────────────────────────────────────────────────────────────

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [role, setRole] = useState("admin");
  const [activeView, setActiveView] = useState("Overview");

  // Reset to Overview whenever the role changes (guards against a Viewer
  // somehow holding a reference to an Admin-only route).
  useEffect(() => {
    setActiveView("Overview");
  }, [role]);

  const handleLogin = (selectedRole) => {
    setRole(selectedRole);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setActiveView("Overview");
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  const ActiveView = VIEWS[activeView] ?? Overview;

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        fontFamily: "'DM Sans', sans-serif",
        background: "#f7f7f5",
      }}
    >
      <link href={FONT_URL} rel="stylesheet" />

      <Sidebar
        role={role}
        activeView={activeView}
        onNavigate={setActiveView}
        onLogout={handleLogout}
      />

      <main
        style={{
          marginLeft: 220,
          flex: 1,
          padding: "36px 40px",
          minHeight: "100vh",
        }}
      >
        <ActiveView role={role} />
      </main>
    </div>
  );
}
