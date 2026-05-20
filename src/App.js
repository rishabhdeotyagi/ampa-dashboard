import { useState, useEffect } from "react";

// ── Data ────────────────────────────────────────────────────────────────────

const ROLES = {
  admin: { label: "Admin", color: "#1a1a2e" },
  manager: { label: "Manager", color: "#16213e" },
  viewer: { label: "Viewer", color: "#0f3460" },
};

const NAV = {
  admin: [
    "Overview",
    "Patients",
    "Users",
    "Organizations",
    "Reports",
    "Settings",
  ],
  manager: ["Overview", "Patients", "Reports"],
  viewer: ["Overview", "Patients"],
};

const STATS = [
  { label: "Total Patients", value: "4,821", delta: "+12%", icon: "👤" },
  { label: "Active Cases", value: "1,203", delta: "+5%", icon: "🩺" },
  { label: "Appointments Today", value: "87", delta: "-3%", icon: "📅" },
  { label: "Avg. Recovery Days", value: "14.2", delta: "-8%", icon: "📈" },
];

const PATIENTS = [
  {
    id: "P-0012",
    name: "Sarah Chen",
    age: 34,
    condition: "Hypertension",
    status: "Active",
    doctor: "Dr. Patel",
    last: "May 18, 2026",
  },
  {
    id: "P-0034",
    name: "James Okafor",
    age: 61,
    condition: "Type 2 Diabetes",
    status: "Critical",
    doctor: "Dr. Nguyen",
    last: "May 19, 2026",
  },
  {
    id: "P-0056",
    name: "Mira Kapoor",
    age: 28,
    condition: "Asthma",
    status: "Recovered",
    doctor: "Dr. Lewis",
    last: "May 10, 2026",
  },
  {
    id: "P-0078",
    name: "Tom Eriksson",
    age: 47,
    condition: "Cardiac Arrhythmia",
    status: "Active",
    doctor: "Dr. Patel",
    last: "May 17, 2026",
  },
  {
    id: "P-0091",
    name: "Layla Hassan",
    age: 55,
    condition: "Chronic Kidney Disease",
    status: "Active",
    doctor: "Dr. Nguyen",
    last: "May 20, 2026",
  },
  {
    id: "P-0104",
    name: "Daniel Wu",
    age: 39,
    condition: "Migraine",
    status: "Recovered",
    doctor: "Dr. Lewis",
    last: "May 5, 2026",
  },
];

const USERS = [
  {
    id: "U-001",
    name: "Aarav Mehta",
    email: "aarav@ampa.health",
    role: "Admin",
    org: "AMPA HQ",
    status: "Active",
  },
  {
    id: "U-002",
    name: "Claire Dubois",
    email: "claire@ampa.health",
    role: "Manager",
    org: "West Wing",
    status: "Active",
  },
  {
    id: "U-003",
    name: "Samuel Torres",
    email: "storres@ampa.health",
    role: "Viewer",
    org: "East Clinic",
    status: "Inactive",
  },
  {
    id: "U-004",
    name: "Priya Nair",
    email: "priya@ampa.health",
    role: "Manager",
    org: "AMPA HQ",
    status: "Active",
  },
];

const ORGS = [
  {
    id: "ORG-01",
    name: "AMPA HQ",
    patients: 2100,
    staff: 120,
    status: "Active",
  },
  {
    id: "ORG-02",
    name: "West Wing Clinic",
    patients: 980,
    staff: 45,
    status: "Active",
  },
  {
    id: "ORG-03",
    name: "East Outpatient",
    patients: 741,
    staff: 30,
    status: "Active",
  },
  {
    id: "ORG-04",
    name: "North Health Post",
    patients: 312,
    staff: 18,
    status: "Inactive",
  },
  {
    id: "ORG-05",
    name: "Downtown Medical",
    patients: 688,
    staff: 37,
    status: "Active",
  },
];

// simple monthly data for sparkline
const CHART_DATA = [210, 340, 290, 450, 380, 520, 490, 610, 580, 700, 660, 820];
const MONTHS = [
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
];

// ── Helpers ──────────────────────────────────────────────────────────────────

const statusBadge = (s) => {
  const map = {
    Active: { bg: "#e8f5e9", color: "#2e7d32" },
    Critical: { bg: "#fdecea", color: "#c62828" },
    Recovered: { bg: "#e3f2fd", color: "#1565c0" },
    Inactive: { bg: "#f5f5f5", color: "#757575" },
    Admin: { bg: "#f3e5f5", color: "#6a1b9a" },
    Manager: { bg: "#e8eaf6", color: "#283593" },
    Viewer: { bg: "#e0f7fa", color: "#00695c" },
  };
  const st = map[s] || { bg: "#f5f5f5", color: "#333" };
  return (
    <span
      style={{
        background: st.bg,
        color: st.color,
        padding: "2px 10px",
        borderRadius: 20,
        fontSize: 11,
        fontWeight: 600,
        letterSpacing: 0.3,
      }}
    >
      {s}
    </span>
  );
};

// ── Mini Chart ────────────────────────────────────────────────────────────────

function Sparkline({ data, months }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const H = 120,
    W = 520;
  const pad = { t: 10, b: 30, l: 10, r: 10 };
  const iW = W - pad.l - pad.r;
  const iH = H - pad.t - pad.b;
  const pts = data.map((v, i) => [
    pad.l + (i / (data.length - 1)) * iW,
    pad.t + iH - ((v - min) / (max - min)) * iH,
  ]);
  const pathD = pts
    .map((p, i) => `${i === 0 ? "M" : "L"}${p[0]},${p[1]}`)
    .join(" ");
  const areaD = `${pathD} L${pts[pts.length - 1][0]},${H - pad.b} L${
    pts[0][0]
  },${H - pad.b} Z`;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", height: H }}>
      <defs>
        <linearGradient id="sg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1a1a2e" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#1a1a2e" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={areaD} fill="url(#sg)" />
      <path
        d={pathD}
        fill="none"
        stroke="#1a1a2e"
        strokeWidth="2"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      {pts.map((p, i) => (
        <g key={i}>
          <circle cx={p[0]} cy={p[1]} r={3} fill="#1a1a2e" />
          <text
            x={p[0]}
            y={H - 8}
            textAnchor="middle"
            fontSize={9}
            fill="#aaa"
            fontFamily="'DM Sans', sans-serif"
          >
            {months[i]}
          </text>
        </g>
      ))}
    </svg>
  );
}

// ── Views ─────────────────────────────────────────────────────────────────────

function Overview({ role }) {
  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <div
          style={{
            fontSize: 11,
            color: "#aaa",
            letterSpacing: 1,
            textTransform: "uppercase",
            marginBottom: 4,
          }}
        >
          Dashboard
        </div>
        <div
          style={{
            fontSize: 22,
            fontWeight: 700,
            color: "#1a1a2e",
            fontFamily: "'Playfair Display', serif",
          }}
        >
          Good morning, Dr. Admin
        </div>
        <div style={{ fontSize: 13, color: "#888", marginTop: 2 }}>
          Wednesday, May 20, 2026 · AMPA Healthcare
        </div>
      </div>

      {/* Stat cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 16,
          marginBottom: 28,
        }}
      >
        {STATS.map((s, i) => (
          <div
            key={i}
            style={{
              background: "#fff",
              borderRadius: 14,
              padding: "20px 22px",
              border: "1px solid #eee",
              boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
            }}
          >
            <div style={{ fontSize: 22, marginBottom: 8 }}>{s.icon}</div>
            <div
              style={{
                fontSize: 24,
                fontWeight: 700,
                color: "#1a1a2e",
                letterSpacing: -0.5,
              }}
            >
              {s.value}
            </div>
            <div style={{ fontSize: 12, color: "#aaa", marginTop: 2 }}>
              {s.label}
            </div>
            <div
              style={{
                fontSize: 11,
                marginTop: 8,
                fontWeight: 600,
                color: s.delta.startsWith("+") ? "#2e7d32" : "#c62828",
              }}
            >
              {s.delta} this month
            </div>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div
        style={{
          background: "#fff",
          borderRadius: 14,
          padding: "22px 24px",
          border: "1px solid #eee",
          boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
          marginBottom: 28,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 16,
          }}
        >
          <div>
            <div style={{ fontSize: 14, fontWeight: 600, color: "#1a1a2e" }}>
              Patient Admissions
            </div>
            <div style={{ fontSize: 11, color: "#aaa" }}>Last 12 months</div>
          </div>
          <div
            style={{
              fontSize: 11,
              background: "#f5f5f5",
              padding: "4px 12px",
              borderRadius: 20,
              color: "#555",
            }}
          >
            Monthly
          </div>
        </div>
        <Sparkline data={CHART_DATA} months={MONTHS} />
      </div>

      {/* Recent patients */}
      <div
        style={{
          background: "#fff",
          borderRadius: 14,
          border: "1px solid #eee",
          boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            padding: "18px 24px",
            borderBottom: "1px solid #f0f0f0",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div style={{ fontSize: 14, fontWeight: 600, color: "#1a1a2e" }}>
            Recent Patients
          </div>
          <div style={{ fontSize: 11, color: "#888", cursor: "pointer" }}>
            View all →
          </div>
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#fafafa" }}>
              {["ID", "Name", "Condition", "Status", "Last Visit"].map((h) => (
                <th
                  key={h}
                  style={{
                    padding: "10px 20px",
                    textAlign: "left",
                    fontSize: 11,
                    color: "#aaa",
                    fontWeight: 600,
                    letterSpacing: 0.5,
                    textTransform: "uppercase",
                  }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {PATIENTS.slice(0, 4).map((p, i) => (
              <tr key={i} style={{ borderTop: "1px solid #f5f5f5" }}>
                <td
                  style={{
                    padding: "12px 20px",
                    fontSize: 12,
                    color: "#aaa",
                    fontFamily: "monospace",
                  }}
                >
                  {p.id}
                </td>
                <td
                  style={{
                    padding: "12px 20px",
                    fontSize: 13,
                    fontWeight: 500,
                    color: "#1a1a2e",
                  }}
                >
                  {p.name}
                </td>
                <td
                  style={{ padding: "12px 20px", fontSize: 12, color: "#555" }}
                >
                  {p.condition}
                </td>
                <td style={{ padding: "12px 20px" }}>
                  {statusBadge(p.status)}
                </td>
                <td
                  style={{ padding: "12px 20px", fontSize: 12, color: "#aaa" }}
                >
                  {p.last}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Patients({ role }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const filtered = PATIENTS.filter(
    (p) =>
      (filter === "All" || p.status === filter) &&
      (p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.condition.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <div
          style={{
            fontSize: 11,
            color: "#aaa",
            letterSpacing: 1,
            textTransform: "uppercase",
            marginBottom: 4,
          }}
        >
          Management
        </div>
        <div
          style={{
            fontSize: 22,
            fontWeight: 700,
            color: "#1a1a2e",
            fontFamily: "'Playfair Display', serif",
          }}
        >
          Patients
        </div>
      </div>

      <div
        style={{
          display: "flex",
          gap: 10,
          marginBottom: 20,
          alignItems: "center",
        }}
      >
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search patients..."
          style={{
            flex: 1,
            padding: "9px 14px",
            borderRadius: 8,
            border: "1px solid #e5e5e5",
            fontSize: 13,
            outline: "none",
            background: "#fff",
            color: "#1a1a2e",
          }}
        />
        {["All", "Active", "Critical", "Recovered"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              padding: "8px 16px",
              borderRadius: 8,
              border: "1px solid #e5e5e5",
              background: filter === f ? "#1a1a2e" : "#fff",
              color: filter === f ? "#fff" : "#555",
              fontSize: 12,
              fontWeight: 500,
              cursor: "pointer",
            }}
          >
            {f}
          </button>
        ))}
      </div>

      <div
        style={{
          background: "#fff",
          borderRadius: 14,
          border: "1px solid #eee",
          boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
          overflow: "hidden",
        }}
      >
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#fafafa" }}>
              {[
                "ID",
                "Name",
                "Age",
                "Condition",
                "Status",
                "Assigned Doctor",
                "Last Visit",
              ].map((h) => (
                <th
                  key={h}
                  style={{
                    padding: "10px 18px",
                    textAlign: "left",
                    fontSize: 11,
                    color: "#aaa",
                    fontWeight: 600,
                    letterSpacing: 0.5,
                    textTransform: "uppercase",
                  }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((p, i) => (
              <tr key={i} style={{ borderTop: "1px solid #f5f5f5" }}>
                <td
                  style={{
                    padding: "13px 18px",
                    fontSize: 11,
                    color: "#aaa",
                    fontFamily: "monospace",
                  }}
                >
                  {p.id}
                </td>
                <td
                  style={{
                    padding: "13px 18px",
                    fontSize: 13,
                    fontWeight: 600,
                    color: "#1a1a2e",
                  }}
                >
                  {p.name}
                </td>
                <td
                  style={{ padding: "13px 18px", fontSize: 12, color: "#555" }}
                >
                  {p.age}
                </td>
                <td
                  style={{ padding: "13px 18px", fontSize: 12, color: "#555" }}
                >
                  {p.condition}
                </td>
                <td style={{ padding: "13px 18px" }}>
                  {statusBadge(p.status)}
                </td>
                <td
                  style={{ padding: "13px 18px", fontSize: 12, color: "#555" }}
                >
                  {p.doctor}
                </td>
                <td
                  style={{ padding: "13px 18px", fontSize: 12, color: "#aaa" }}
                >
                  {p.last}
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td
                  colSpan={7}
                  style={{
                    padding: 32,
                    textAlign: "center",
                    color: "#bbb",
                    fontSize: 13,
                  }}
                >
                  No patients found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Users() {
  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <div
          style={{
            fontSize: 11,
            color: "#aaa",
            letterSpacing: 1,
            textTransform: "uppercase",
            marginBottom: 4,
          }}
        >
          Administration
        </div>
        <div
          style={{
            fontSize: 22,
            fontWeight: 700,
            color: "#1a1a2e",
            fontFamily: "'Playfair Display', serif",
          }}
        >
          User Management
        </div>
      </div>
      <div
        style={{
          background: "#fff",
          borderRadius: 14,
          border: "1px solid #eee",
          boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            padding: "16px 22px",
            borderBottom: "1px solid #f0f0f0",
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <span style={{ fontSize: 13, fontWeight: 600, color: "#1a1a2e" }}>
            {USERS.length} Users
          </span>
          <button
            style={{
              padding: "7px 16px",
              borderRadius: 8,
              border: "none",
              background: "#1a1a2e",
              color: "#fff",
              fontSize: 12,
              fontWeight: 500,
              cursor: "pointer",
            }}
          >
            + Invite User
          </button>
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#fafafa" }}>
              {["ID", "Name", "Email", "Role", "Organization", "Status"].map(
                (h) => (
                  <th
                    key={h}
                    style={{
                      padding: "10px 20px",
                      textAlign: "left",
                      fontSize: 11,
                      color: "#aaa",
                      fontWeight: 600,
                      letterSpacing: 0.5,
                      textTransform: "uppercase",
                    }}
                  >
                    {h}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody>
            {USERS.map((u, i) => (
              <tr key={i} style={{ borderTop: "1px solid #f5f5f5" }}>
                <td
                  style={{
                    padding: "13px 20px",
                    fontSize: 11,
                    color: "#aaa",
                    fontFamily: "monospace",
                  }}
                >
                  {u.id}
                </td>
                <td
                  style={{
                    padding: "13px 20px",
                    fontSize: 13,
                    fontWeight: 600,
                    color: "#1a1a2e",
                  }}
                >
                  {u.name}
                </td>
                <td
                  style={{ padding: "13px 20px", fontSize: 12, color: "#777" }}
                >
                  {u.email}
                </td>
                <td style={{ padding: "13px 20px" }}>{statusBadge(u.role)}</td>
                <td
                  style={{ padding: "13px 20px", fontSize: 12, color: "#555" }}
                >
                  {u.org}
                </td>
                <td style={{ padding: "13px 20px" }}>
                  {statusBadge(u.status)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Organizations() {
  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <div
          style={{
            fontSize: 11,
            color: "#aaa",
            letterSpacing: 1,
            textTransform: "uppercase",
            marginBottom: 4,
          }}
        >
          Administration
        </div>
        <div
          style={{
            fontSize: 22,
            fontWeight: 700,
            color: "#1a1a2e",
            fontFamily: "'Playfair Display', serif",
          }}
        >
          Organizations
        </div>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 16,
        }}
      >
        {ORGS.map((o, i) => (
          <div
            key={i}
            style={{
              background: "#fff",
              borderRadius: 14,
              padding: "20px 22px",
              border: "1px solid #eee",
              boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                marginBottom: 14,
              }}
            >
              <div style={{ fontSize: 14, fontWeight: 700, color: "#1a1a2e" }}>
                {o.name}
              </div>
              {statusBadge(o.status)}
            </div>
            <div
              style={{
                fontSize: 11,
                color: "#aaa",
                fontFamily: "monospace",
                marginBottom: 12,
              }}
            >
              {o.id}
            </div>
            <div style={{ display: "flex", gap: 20 }}>
              <div>
                <div
                  style={{ fontSize: 18, fontWeight: 700, color: "#1a1a2e" }}
                >
                  {o.patients.toLocaleString()}
                </div>
                <div style={{ fontSize: 11, color: "#aaa" }}>Patients</div>
              </div>
              <div>
                <div
                  style={{ fontSize: 18, fontWeight: 700, color: "#1a1a2e" }}
                >
                  {o.staff}
                </div>
                <div style={{ fontSize: 11, color: "#aaa" }}>Staff</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Reports() {
  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <div
          style={{
            fontSize: 11,
            color: "#aaa",
            letterSpacing: 1,
            textTransform: "uppercase",
            marginBottom: 4,
          }}
        >
          Analytics
        </div>
        <div
          style={{
            fontSize: 22,
            fontWeight: 700,
            color: "#1a1a2e",
            fontFamily: "'Playfair Display', serif",
          }}
        >
          Reports
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {[
          {
            title: "Monthly Admissions Report",
            desc: "Patient intake summary for May 2026",
            tag: "PDF",
            date: "May 20",
          },
          {
            title: "HIPAA Compliance Audit",
            desc: "Q2 2026 security & access log review",
            tag: "PDF",
            date: "May 15",
          },
          {
            title: "Outcome Analytics",
            desc: "Recovery rates by condition & department",
            tag: "CSV",
            date: "May 10",
          },
          {
            title: "Staff Utilization Report",
            desc: "Doctor workload & appointment coverage",
            tag: "CSV",
            date: "May 8",
          },
        ].map((r, i) => (
          <div
            key={i}
            style={{
              background: "#fff",
              borderRadius: 14,
              padding: "20px 22px",
              border: "1px solid #eee",
              boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: "#1a1a2e",
                  marginBottom: 4,
                }}
              >
                {r.title}
              </div>
              <div style={{ fontSize: 12, color: "#aaa" }}>{r.desc}</div>
              <div style={{ fontSize: 11, color: "#bbb", marginTop: 6 }}>
                {r.date}
              </div>
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-end",
                gap: 8,
              }}
            >
              <span
                style={{
                  background: "#f5f5f5",
                  color: "#555",
                  fontSize: 10,
                  padding: "2px 8px",
                  borderRadius: 6,
                  fontWeight: 600,
                }}
              >
                {r.tag}
              </span>
              <button
                style={{
                  padding: "6px 14px",
                  borderRadius: 8,
                  border: "1px solid #e5e5e5",
                  background: "#fff",
                  fontSize: 11,
                  color: "#555",
                  cursor: "pointer",
                }}
              >
                Download
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Settings() {
  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <div
          style={{
            fontSize: 11,
            color: "#aaa",
            letterSpacing: 1,
            textTransform: "uppercase",
            marginBottom: 4,
          }}
        >
          Configuration
        </div>
        <div
          style={{
            fontSize: 22,
            fontWeight: 700,
            color: "#1a1a2e",
            fontFamily: "'Playfair Display', serif",
          }}
        >
          Settings
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {[
          { label: "Organization Name", value: "AMPA Healthcare" },
          { label: "Admin Email", value: "admin@ampa.health" },
          { label: "HIPAA Mode", value: "Enabled" },
          { label: "Session Timeout", value: "30 minutes" },
          { label: "2FA Authentication", value: "Required for all users" },
        ].map((s, i) => (
          <div
            key={i}
            style={{
              background: "#fff",
              borderRadius: 12,
              padding: "16px 22px",
              border: "1px solid #eee",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span style={{ fontSize: 13, color: "#555" }}>{s.label}</span>
            <span style={{ fontSize: 13, fontWeight: 600, color: "#1a1a2e" }}>
              {s.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Login ─────────────────────────────────────────────────────────────────────

function Login({ onLogin }) {
  const [role, setRole] = useState("admin");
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
      <link
        href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@700&display=swap"
        rel="stylesheet"
      />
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

        <div style={{ marginBottom: 20 }}>
          <label
            style={{
              fontSize: 11,
              color: "#aaa",
              letterSpacing: 0.5,
              textTransform: "uppercase",
              display: "block",
              marginBottom: 6,
            }}
          >
            Email
          </label>
          <input
            defaultValue="admin@ampa.health"
            style={{
              width: "100%",
              padding: "10px 14px",
              borderRadius: 10,
              border: "1px solid #e5e5e5",
              fontSize: 13,
              outline: "none",
              boxSizing: "border-box",
              color: "#1a1a2e",
            }}
          />
        </div>

        <div style={{ marginBottom: 20 }}>
          <label
            style={{
              fontSize: 11,
              color: "#aaa",
              letterSpacing: 0.5,
              textTransform: "uppercase",
              display: "block",
              marginBottom: 6,
            }}
          >
            Password
          </label>
          <input
            type="password"
            defaultValue="••••••••"
            style={{
              width: "100%",
              padding: "10px 14px",
              borderRadius: 10,
              border: "1px solid #e5e5e5",
              fontSize: 13,
              outline: "none",
              boxSizing: "border-box",
              color: "#1a1a2e",
            }}
          />
        </div>

        <div style={{ marginBottom: 28 }}>
          <label
            style={{
              fontSize: 11,
              color: "#aaa",
              letterSpacing: 0.5,
              textTransform: "uppercase",
              display: "block",
              marginBottom: 8,
            }}
          >
            Login as
          </label>
          <div style={{ display: "flex", gap: 8 }}>
            {Object.entries(ROLES).map(([key, val]) => (
              <button
                key={key}
                onClick={() => setRole(key)}
                style={{
                  flex: 1,
                  padding: "9px 0",
                  borderRadius: 10,
                  border: `1px solid ${role === key ? "#1a1a2e" : "#e5e5e5"}`,
                  background: role === key ? "#1a1a2e" : "#fff",
                  color: role === key ? "#fff" : "#555",
                  fontSize: 12,
                  fontWeight: 500,
                  cursor: "pointer",
                }}
              >
                {val.label}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={() => onLogin(role)}
          style={{
            width: "100%",
            padding: "12px",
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

        <div
          style={{
            textAlign: "center",
            marginTop: 16,
            fontSize: 11,
            color: "#bbb",
          }}
        >
          Protected by end-to-end encryption
        </div>
      </div>
    </div>
  );
}

// ── App Shell ─────────────────────────────────────────────────────────────────

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [role, setRole] = useState("admin");
  const [active, setActive] = useState("Overview");

  const handleLogin = (r) => {
    setRole(r);
    setLoggedIn(true);
    setActive("Overview");
  };
  const handleLogout = () => {
    setLoggedIn(false);
    setActive("Overview");
  };

  useEffect(() => {
    setActive("Overview");
  }, [role]);

  if (!loggedIn) return <Login onLogin={handleLogin} />;

  const navItems = NAV[role];

  const renderView = () => {
    switch (active) {
      case "Overview":
        return <Overview role={role} />;
      case "Patients":
        return <Patients role={role} />;
      case "Users":
        return <Users />;
      case "Organizations":
        return <Organizations />;
      case "Reports":
        return <Reports />;
      case "Settings":
        return <Settings />;
      default:
        return <Overview role={role} />;
    }
  };

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        fontFamily: "'DM Sans', sans-serif",
        background: "#f7f7f5",
      }}
    >
      <link
        href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@700&display=swap"
        rel="stylesheet"
      />

      {/* Sidebar */}
      <div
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

        {/* Role badge */}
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
              {role === "admin" ? "A" : role === "manager" ? "M" : "V"}
            </div>
            <div>
              <div style={{ fontSize: 12, fontWeight: 600, color: "#1a1a2e" }}>
                {ROLES[role].label}
              </div>
              <div style={{ fontSize: 10, color: "#aaa" }}>ampa.health</div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: "0 10px" }}>
          {navItems.map((item) => (
            <button
              key={item}
              onClick={() => setActive(item)}
              style={{
                width: "100%",
                padding: "10px 14px",
                borderRadius: 10,
                border: "none",
                textAlign: "left",
                cursor: "pointer",
                background: active === item ? "#f0f0ee" : "transparent",
                color: active === item ? "#1a1a2e" : "#888",
                fontSize: 13,
                fontWeight: active === item ? 600 : 400,
                marginBottom: 2,
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <span
                style={{
                  width: 4,
                  height: 4,
                  borderRadius: "50%",
                  background: active === item ? "#1a1a2e" : "transparent",
                  display: "inline-block",
                }}
              />
              {item}
            </button>
          ))}
        </nav>

        <div style={{ padding: "0 10px" }}>
          <button
            onClick={handleLogout}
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
            }}
          >
            ← Sign out
          </button>
        </div>
      </div>

      {/* Main content */}
      <div
        style={{
          marginLeft: 220,
          flex: 1,
          padding: "36px 40px",
          minHeight: "100vh",
        }}
      >
        {renderView()}
      </div>
    </div>
  );
}
