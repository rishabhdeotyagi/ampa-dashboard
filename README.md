# AMPA Health — Admin Portal

A role-based healthcare administration dashboard built with React. This project is a portfolio demonstration of architecture and UX patterns applied in a real HIPAA-compliant admin portal I built professionally at 23 Ventures.

**[Live Demo →](https://ampa-dashboard-sigma.vercel.app)** &nbsp;|&nbsp; **[Portfolio](https://github.com/rishabhdeotyagi)**

> **Note:** All patient, user, and organisation data shown is entirely fictional and for demonstration purposes only. No real patient information is represented.

---

## Background

At [23 Ventures](https://23ventures.com), I independently built the AMPA Healthcare Admin Portal — a production React JS application with role-based access control, secure API integrations, and HIPAA-compliant data handling. This repository demonstrates the same architectural patterns in a public, portfolio-safe format.

---

## Features

- **Role-Based Access Control (RBAC)** — Three roles (Admin, Manager, Viewer) each expose a different subset of navigation and data. Access is enforced at the routing level, mirroring server-side RBAC in the production system.
- **Patient Management** — Searchable, filterable patient table with live query filtering via a custom `usePatientFilter` hook.
- **KPI Dashboard** — At-a-glance stat cards with delta indicators and a custom SVG sparkline chart built without an external charting library.
- **User & Organisation Management** — Admin-only views for managing users, roles, and linked healthcare organisations.
- **Reports** — Role-scoped downloadable report listings (PDF/CSV).
- **Settings** — Organisation-level configuration panel.

---

## Demo

**[https://ampa-dashboard-sigma.vercel.app](https://ampa-dashboard-sigma.vercel.app)**

No credentials required. Select a role on the login screen to explore access differences:

| Role    | Pages Available                                             |
| ------- | ----------------------------------------------------------- |
| Admin   | Overview, Patients, Users, Organizations, Reports, Settings |
| Manager | Overview, Patients, Reports                                 |
| Viewer  | Overview, Patients                                          |

---

## Tech Stack

| Layer        | Choice                                    | Reason                                                                            |
| ------------ | ----------------------------------------- | --------------------------------------------------------------------------------- |
| UI Framework | React 18                                  | Component model, hooks, ecosystem                                                 |
| State        | `useState` / `useEffect`                  | Scoped local state; Redux would be added for shared async state in production     |
| Custom Logic | Custom hooks (`usePatientFilter`)         | Keeps views as pure presentational components, logic independently testable       |
| Styling      | Inline styles with shared style objects   | Zero build-step dependency; CSS modules or Tailwind in production                 |
| Charts       | Custom SVG                                | Avoids chart library overhead for a single sparkline; handles flat-data edge case |
| Fonts        | Google Fonts (DM Sans + Playfair Display) | Clean, professional typographic pairing suited to clinical environments           |
| Deployment   | Vercel                                    | Automatic deploys from `main` branch                                              |

---

## Project Structure

```
src/
├── index.js                     # CRA entry point
├── App.jsx                      # Auth state, layout shell, route rendering
├── constants/
│   └── index.js                 # Role config, nav map, mock data, badge styles
├── components/
│   └── index.jsx                # Shared UI: StatusBadge, Sparkline, Card, PageHeader, TableHeader
├── hooks/
│   └── usePatientFilter.js      # Search + filter logic, memoised with useMemo
└── views/
    └── index.jsx                # Page components: Overview, Patients, Users, Orgs, Reports, Settings
```

Each layer has a single responsibility:

- **`constants/`** — All static config and mock data in one place, not scattered across components.
- **`components/`** — Reusable primitives with no business logic.
- **`hooks/`** — Business logic extracted from views, independently testable.
- **`views/`** — Presentational only; no direct data fetching.

---

## Getting Started

```bash
# Clone the repo
git clone https://github.com/rishabhdeotyagi/ampa-dashboard.git
cd ampa-dashboard

# Install dependencies
npm install

# Start development server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Architecture Notes

### RBAC Design

The `ROLE_NAV` map in `constants/index.js` controls which sidebar routes are available per role. The active view resets to `Overview` on role change (via `useEffect`) to prevent a lower-privileged role from holding a stale reference to a restricted route. In production, this client-side guard is paired with server-side access control on every API endpoint.

### Custom SVG Chart

The `Sparkline` component in `components/index.jsx` is a hand-rolled SVG line chart. This avoids pulling in Recharts or Chart.js for a single graph, keeping the bundle lean. It includes a zero-range guard for flat data and an `aria-label` for accessibility.

### Mock Data

All data is defined in `constants/index.js`. In production this is replaced by Axios API calls, with data fetching managed via React Query and sensitive fields handled per HIPAA requirements.

---

## What I Would Add in Production

- **React Query** for server state, caching, and background refetching
- **Redux Toolkit** for shared auth state and cross-view notifications
- **React Router** for deep-linkable routes with route-level access guards
- **Jest + React Testing Library** unit tests for hooks and components
- **Storybook** component catalogue
- **WCAG 2.1 AA** full accessibility audit
- Real JWT-based auth with role claims, replacing the demo role picker

---

## Related Professional Experience

This project is based on work I did at **23 Ventures** (Jan 2025 – Present), where I:

- Independently built the production AMPA Admin Portal in React JS + Ant Design with real RBAC, secure API integrations, and HIPAA-compliant data handling
- Architected an offline-first React Native mobile app with local storage sync and conflict resolution
- Collaborated with a US-based product team across timezones in an agile, CI/CD workflow

---

## License

MIT
