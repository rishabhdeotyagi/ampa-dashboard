/**
 * @file views/index.jsx
 * @description Page-level view components, one per sidebar route.
 * Each view is intentionally kept as a pure presentational component —
 * data fetching and state belong in hooks or a future Redux slice.
 */

import { StatusBadge, Sparkline, PageHeader, Card, TableHeader } from "../components";
import { usePatientFilter } from "../hooks/usePatientFilter";
import {
  MOCK_STATS,
  MOCK_PATIENTS,
  MOCK_USERS,
  MOCK_ORGS,
  ADMISSION_DATA,
  ADMISSION_MONTHS,
} from "../constants";

// ─── Shared table style helpers ────────────────────────────────────────────

const TD = { padding: "13px 20px", fontSize: 13, color: "#1a1a2e" };
const TD_MUTED = { ...TD, fontSize: 12, color: "#777" };
const TD_MONO = { ...TD_MUTED, fontFamily: "monospace", fontSize: 11, color: "#aaa" };
const ROW_BORDER = { borderTop: "1px solid #f5f5f5" };

// ─── Overview ──────────────────────────────────────────────────────────────

export function Overview() {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long", year: "numeric", month: "long", day: "numeric",
  });

  return (
    <div>
      {/* Greeting */}
      <div style={{ marginBottom: 28 }}>
        <div style={{ fontSize: 11, color: "#aaa", letterSpacing: 1, textTransform: "uppercase", marginBottom: 4 }}>
          Dashboard
        </div>
        <div style={{ fontSize: 22, fontWeight: 700, color: "#1a1a2e", fontFamily: "'Playfair Display', serif" }}>
          Good morning, Dr. Admin
        </div>
        <div style={{ fontSize: 13, color: "#888", marginTop: 2 }}>
          {today} · AMPA Healthcare
        </div>
      </div>

      {/* KPI stat cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 28 }}>
        {MOCK_STATS.map((stat) => (
          <Card key={stat.label} style={{ padding: "20px 22px" }}>
            <div style={{ fontSize: 22, marginBottom: 8 }}>{stat.icon}</div>
            <div style={{ fontSize: 24, fontWeight: 700, color: "#1a1a2e", letterSpacing: -0.5 }}>{stat.value}</div>
            <div style={{ fontSize: 12, color: "#aaa", marginTop: 2 }}>{stat.label}</div>
            <div style={{
              fontSize: 11, marginTop: 8, fontWeight: 600,
              color: stat.delta.startsWith("+") ? "#2e7d32" : "#c62828",
            }}>
              {stat.delta} this month
            </div>
          </Card>
        ))}
      </div>

      {/* Admissions chart */}
      <Card style={{ padding: "22px 24px", marginBottom: 28 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <div>
            <div style={{ fontSize: 14, fontWeight: 600, color: "#1a1a2e" }}>Patient Admissions</div>
            <div style={{ fontSize: 11, color: "#aaa" }}>Last 12 months</div>
          </div>
          <span style={{ fontSize: 11, background: "#f5f5f5", padding: "4px 12px", borderRadius: 20, color: "#555" }}>
            Monthly
          </span>
        </div>
        <Sparkline data={ADMISSION_DATA} months={ADMISSION_MONTHS} />
      </Card>

      {/* Recent patients table */}
      <Card style={{ overflow: "hidden" }}>
        <div style={{ padding: "18px 24px", borderBottom: "1px solid #f0f0f0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 14, fontWeight: 600, color: "#1a1a2e" }}>Recent Patients</span>
          <span style={{ fontSize: 11, color: "#888", cursor: "pointer" }}>View all →</span>
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <TableHeader columns={["ID", "Name", "Condition", "Status", "Last Visit"]} />
          <tbody>
            {MOCK_PATIENTS.slice(0, 4).map((p) => (
              <tr key={p.id} style={ROW_BORDER}>
                <td style={TD_MONO}>{p.id}</td>
                <td style={{ ...TD, fontWeight: 500 }}>{p.name}</td>
                <td style={TD_MUTED}>{p.condition}</td>
                <td style={{ padding: "12px 20px" }}><StatusBadge label={p.status} /></td>
                <td style={TD_MUTED}>{p.lastVisit}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

// ─── Patients ──────────────────────────────────────────────────────────────

const STATUS_FILTERS = ["All", "Active", "Critical", "Recovered"];

export function Patients() {
  const { filtered, search, setSearch, statusFilter, setStatusFilter } =
    usePatientFilter(MOCK_PATIENTS);

  return (
    <div>
      <PageHeader eyebrow="Management" title="Patients" />

      {/* Search + filter bar */}
      <div style={{ display: "flex", gap: 10, marginBottom: 20, alignItems: "center" }}>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name or condition…"
          aria-label="Search patients"
          style={{
            flex: 1, padding: "9px 14px", borderRadius: 8,
            border: "1px solid #e5e5e5", fontSize: 13, outline: "none",
            background: "#fff", color: "#1a1a2e",
          }}
        />
        {STATUS_FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setStatusFilter(f)}
            style={{
              padding: "8px 16px", borderRadius: 8,
              border: `1px solid ${statusFilter === f ? "#1a1a2e" : "#e5e5e5"}`,
              background: statusFilter === f ? "#1a1a2e" : "#fff",
              color: statusFilter === f ? "#fff" : "#555",
              fontSize: 12, fontWeight: 500, cursor: "pointer",
            }}
          >
            {f}
          </button>
        ))}
      </div>

      <Card style={{ overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <TableHeader columns={["ID", "Name", "Age", "Condition", "Status", "Doctor", "Last Visit"]} />
          <tbody>
            {filtered.length > 0 ? (
              filtered.map((p) => (
                <tr key={p.id} style={ROW_BORDER}>
                  <td style={TD_MONO}>{p.id}</td>
                  <td style={{ ...TD, fontWeight: 600 }}>{p.name}</td>
                  <td style={TD_MUTED}>{p.age}</td>
                  <td style={TD_MUTED}>{p.condition}</td>
                  <td style={{ padding: "13px 20px" }}><StatusBadge label={p.status} /></td>
                  <td style={TD_MUTED}>{p.doctor}</td>
                  <td style={TD_MUTED}>{p.lastVisit}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} style={{ padding: 32, textAlign: "center", color: "#bbb", fontSize: 13 }}>
                  No patients match your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

// ─── Users ─────────────────────────────────────────────────────────────────

export function Users() {
  return (
    <div>
      <PageHeader eyebrow="Administration" title="User Management" />
      <Card style={{ overflow: "hidden" }}>
        <div style={{ padding: "16px 22px", borderBottom: "1px solid #f0f0f0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: "#1a1a2e" }}>{MOCK_USERS.length} Users</span>
          <button style={{
            padding: "7px 16px", borderRadius: 8, border: "none",
            background: "#1a1a2e", color: "#fff", fontSize: 12, fontWeight: 500, cursor: "pointer",
          }}>
            + Invite User
          </button>
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <TableHeader columns={["ID", "Name", "Email", "Role", "Organization", "Status"]} />
          <tbody>
            {MOCK_USERS.map((u) => (
              <tr key={u.id} style={ROW_BORDER}>
                <td style={TD_MONO}>{u.id}</td>
                <td style={{ ...TD, fontWeight: 600 }}>{u.name}</td>
                <td style={TD_MUTED}>{u.email}</td>
                <td style={{ padding: "13px 20px" }}><StatusBadge label={u.role} /></td>
                <td style={TD_MUTED}>{u.org}</td>
                <td style={{ padding: "13px 20px" }}><StatusBadge label={u.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

// ─── Organizations ─────────────────────────────────────────────────────────

export function Organizations() {
  return (
    <div>
      <PageHeader eyebrow="Administration" title="Organizations" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
        {MOCK_ORGS.map((org) => (
          <Card key={org.id} style={{ padding: "20px 22px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
              <span style={{ fontSize: 14, fontWeight: 700, color: "#1a1a2e" }}>{org.name}</span>
              <StatusBadge label={org.status} />
            </div>
            <div style={{ fontSize: 11, color: "#aaa", fontFamily: "monospace", marginBottom: 14 }}>{org.id}</div>
            <div style={{ display: "flex", gap: 24 }}>
              <div>
                <div style={{ fontSize: 20, fontWeight: 700, color: "#1a1a2e" }}>{org.patients.toLocaleString()}</div>
                <div style={{ fontSize: 11, color: "#aaa" }}>Patients</div>
              </div>
              <div>
                <div style={{ fontSize: 20, fontWeight: 700, color: "#1a1a2e" }}>{org.staff}</div>
                <div style={{ fontSize: 11, color: "#aaa" }}>Staff</div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ─── Reports ───────────────────────────────────────────────────────────────

const REPORTS = [
  { title: "Monthly Admissions Report",  desc: "Patient intake summary for May 2026",           tag: "PDF", date: "May 20" },
  { title: "HIPAA Compliance Audit",     desc: "Q2 2026 security & access log review",          tag: "PDF", date: "May 15" },
  { title: "Outcome Analytics",          desc: "Recovery rates by condition & department",       tag: "CSV", date: "May 10" },
  { title: "Staff Utilization Report",   desc: "Doctor workload & appointment coverage",         tag: "CSV", date: "May 8"  },
];

export function Reports() {
  return (
    <div>
      <PageHeader eyebrow="Analytics" title="Reports" />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {REPORTS.map((r) => (
          <Card key={r.title} style={{ padding: "20px 22px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#1a1a2e", marginBottom: 4 }}>{r.title}</div>
              <div style={{ fontSize: 12, color: "#aaa" }}>{r.desc}</div>
              <div style={{ fontSize: 11, color: "#bbb", marginTop: 6 }}>{r.date}</div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8 }}>
              <span style={{ background: "#f5f5f5", color: "#555", fontSize: 10, padding: "2px 8px", borderRadius: 6, fontWeight: 600 }}>
                {r.tag}
              </span>
              <button style={{
                padding: "6px 14px", borderRadius: 8,
                border: "1px solid #e5e5e5", background: "#fff",
                fontSize: 11, color: "#555", cursor: "pointer",
              }}>
                Download
              </button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ─── Settings ──────────────────────────────────────────────────────────────

const SETTINGS_ROWS = [
  { label: "Organization Name",    value: "AMPA Healthcare"           },
  { label: "Admin Email",          value: "admin@ampa.health"         },
  { label: "HIPAA Mode",           value: "Enabled"                   },
  { label: "Session Timeout",      value: "30 minutes"                },
  { label: "2FA Authentication",   value: "Required for all users"    },
];

export function Settings() {
  return (
    <div>
      <PageHeader eyebrow="Configuration" title="Settings" />
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {SETTINGS_ROWS.map((row) => (
          <Card key={row.label} style={{ padding: "16px 22px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 13, color: "#555" }}>{row.label}</span>
            <span style={{ fontSize: 13, fontWeight: 600, color: "#1a1a2e" }}>{row.value}</span>
          </Card>
        ))}
      </div>
    </div>
  );
}
