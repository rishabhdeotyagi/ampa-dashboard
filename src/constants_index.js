/**
 * @file constants/index.js
 * @description Centralised application constants.
 * In a production environment these would be replaced by API responses
 * and environment-specific config (e.g. process.env.REACT_APP_*).
 */

// ─── Role Configuration ────────────────────────────────────────────────────

/** Supported user roles and their display metadata. */
export const ROLES = {
  admin:   { label: "Admin",   initial: "A" },
  manager: { label: "Manager", initial: "M" },
  viewer:  { label: "Viewer",  initial: "V" },
};

/**
 * Role-based navigation map.
 * Controls which sidebar items are visible per role — mirrors RBAC
 * enforced server-side in a real HIPAA-compliant deployment.
 */
export const ROLE_NAV = {
  admin:   ["Overview", "Patients", "Users", "Organizations", "Reports", "Settings"],
  manager: ["Overview", "Patients", "Reports"],
  viewer:  ["Overview", "Patients"],
};

// ─── Chart Data ────────────────────────────────────────────────────────────

/** Monthly patient admission counts — last 12 months (mock). */
export const ADMISSION_DATA = [210, 340, 290, 450, 380, 520, 490, 610, 580, 700, 660, 820];
export const ADMISSION_MONTHS = ["Jun","Jul","Aug","Sep","Oct","Nov","Dec","Jan","Feb","Mar","Apr","May"];

// ─── Mock Data ─────────────────────────────────────────────────────────────
// NOTE: All data below is entirely fictional and for demonstration purposes.
// No real patient or user information is represented.

export const MOCK_STATS = [
  { label: "Total Patients",      value: "4,821", delta: "+12%", icon: "👤" },
  { label: "Active Cases",        value: "1,203", delta: "+5%",  icon: "🩺" },
  { label: "Appointments Today",  value: "87",    delta: "-3%",  icon: "📅" },
  { label: "Avg. Recovery Days",  value: "14.2",  delta: "-8%",  icon: "📈" },
];

export const MOCK_PATIENTS = [
  { id: "P-0012", name: "Sarah Chen",    age: 34, condition: "Hypertension",           status: "Active",    doctor: "Dr. Patel",  lastVisit: "May 18, 2026" },
  { id: "P-0034", name: "James Okafor",  age: 61, condition: "Type 2 Diabetes",         status: "Critical",  doctor: "Dr. Nguyen", lastVisit: "May 19, 2026" },
  { id: "P-0056", name: "Mira Kapoor",   age: 28, condition: "Asthma",                  status: "Recovered", doctor: "Dr. Lewis",  lastVisit: "May 10, 2026" },
  { id: "P-0078", name: "Tom Eriksson",  age: 47, condition: "Cardiac Arrhythmia",      status: "Active",    doctor: "Dr. Patel",  lastVisit: "May 17, 2026" },
  { id: "P-0091", name: "Layla Hassan",  age: 55, condition: "Chronic Kidney Disease",  status: "Active",    doctor: "Dr. Nguyen", lastVisit: "May 20, 2026" },
  { id: "P-0104", name: "Daniel Wu",     age: 39, condition: "Migraine",                status: "Recovered", doctor: "Dr. Lewis",  lastVisit: "May 5, 2026"  },
];

export const MOCK_USERS = [
  { id: "U-001", name: "Aarav Mehta",    email: "aarav@ampa.health",   role: "Admin",   org: "AMPA HQ",     status: "Active"   },
  { id: "U-002", name: "Claire Dubois",  email: "claire@ampa.health",  role: "Manager", org: "West Wing",   status: "Active"   },
  { id: "U-003", name: "Samuel Torres",  email: "storres@ampa.health", role: "Viewer",  org: "East Clinic", status: "Inactive" },
  { id: "U-004", name: "Priya Nair",     email: "priya@ampa.health",   role: "Manager", org: "AMPA HQ",     status: "Active"   },
];

export const MOCK_ORGS = [
  { id: "ORG-01", name: "AMPA HQ",           patients: 2100, staff: 120, status: "Active"   },
  { id: "ORG-02", name: "West Wing Clinic",   patients: 980,  staff: 45,  status: "Active"   },
  { id: "ORG-03", name: "East Outpatient",    patients: 741,  staff: 30,  status: "Active"   },
  { id: "ORG-04", name: "North Health Post",  patients: 312,  staff: 18,  status: "Inactive" },
  { id: "ORG-05", name: "Downtown Medical",   patients: 688,  staff: 37,  status: "Active"   },
];

// ─── Status Badge Styles ───────────────────────────────────────────────────

/** Semantic colour map for status/role badge components. */
export const STATUS_STYLES = {
  Active:    { bg: "#e8f5e9", color: "#2e7d32" },
  Critical:  { bg: "#fdecea", color: "#c62828" },
  Recovered: { bg: "#e3f2fd", color: "#1565c0" },
  Inactive:  { bg: "#f5f5f5", color: "#757575" },
  Admin:     { bg: "#f3e5f5", color: "#6a1b9a" },
  Manager:   { bg: "#e8eaf6", color: "#283593" },
  Viewer:    { bg: "#e0f7fa", color: "#00695c" },
};
