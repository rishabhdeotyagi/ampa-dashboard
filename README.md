# AMPA Health — Admin Portal

A role-based healthcare administration dashboard built with React. Designed to mirror the architecture and UX patterns of a real HIPAA-compliant admin portal, with clean separation of concerns, custom hooks, and a component-driven structure.

**[Live Demo →](https://ampa-dashboard.vercel.app)** &nbsp;|&nbsp; Built by [Rishabh Deo Tyagi](https://github.com/rishabhdeotyagi)

---

## Overview

This project demonstrates how a multi-role admin portal for a healthcare SaaS product might be structured in React — covering role-based access control (RBAC), reusable component architecture, custom hooks for business logic, and a clean, minimal UI suited to clinical environments.

It is based on patterns I applied while building a production HIPAA-compliant healthcare application at 23 Ventures.

---

## Features

- **Role-Based Access Control** — Three roles (Admin, Manager, Viewer) each expose a different subset of navigation and data. Access is enforced at the routing level, mirroring server-side RBAC.
- **Patient Management** — Searchable, filterable patient table with live query filtering via a custom `usePatientFilter` hook.
- **KPI Dashboard** — At-a-glance stat cards and a custom SVG sparkline chart (no external charting library).
- **User & Organisation Management** — Admin-only views for managing users, roles, and linked healthcare organisations.
- **Reports** — Downloadable report listings (PDF/CSV), scoped by role.
- **Settings** — Organisation-level configuration panel.

---

## Tech Stack

| Layer | Choice | Reason |
|---|---|---|
| UI framework | React 18 | Component model, hooks, ecosystem |
| State | `useState` / `useEffect` | Scoped local state; Redux would be added for shared async state in production |
| Custom logic | Custom hooks (`usePatientFilter`) | Keeps views as pure presentational components |
| Styling | Inline styles with shared style objects | Zero build-step dependency; CSS modules or Tailwind in production |
| Charts | Custom SVG | Avoids chart library overhead for a single sparkline |
| Fonts | Google Fonts (DM Sans + Playfair Display) | Clean, professional typographic pairing |
| Deployment | Vercel | Automatic deploys from `main` branch |

---

## Project Structure

```
src/
├── App.jsx              # Root component — auth state, layout shell, routing
├── constants/
│   └── index.js         # Role config, nav map, mock data, badge styles
├── components/
│   └── index.jsx        # Shared UI: StatusBadge, Sparkline, Card, PageHeader, TableHeader
├── hooks/
│   └── usePatientFilter.js  # Search + filter logic, memoised with useMemo
└── views/
    └── index.jsx        # Page components: Overview, Patients, Users, Orgs, Reports, Settings
```

Each layer has a single responsibility:
- **`constants/`** — All static config and mock data lives here, not scattered across components.
- **`components/`** — Reusable primitives with no business logic.
- **`hooks/`** — Business logic extracted out of views, independently testable.
- **`views/`** — Presentational only; receive data via props or hooks.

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

Then open [http://localhost:3000](http://localhost:3000).

**Demo credentials** — no real auth is required. On the login screen, select a role to explore the access differences:

| Role | Access |
|---|---|
| Admin | All pages |
| Manager | Overview, Patients, Reports |
| Viewer | Overview, Patients |

---

## Architecture Notes

### RBAC Design

The `ROLE_NAV` map in `constants/index.js` controls which sidebar routes are available per role. The active view is also reset to `Overview` on role change (via `useEffect`) to prevent a lower-privileged role from holding a stale reference to a restricted route. In production, this client-side guard would be paired with server-side access control on every API endpoint.

### No External Chart Library

The `Sparkline` component in `components/index.jsx` is a hand-rolled SVG chart. This avoids pulling in Recharts or Chart.js for a single line graph, keeping the bundle lean. It handles edge cases like flat data (zero-range guard) and is fully accessible via `aria-label`.

### Mock Data

All patient, user, and organisation data is entirely fictional and defined in `constants/index.js`. In a real deployment this would be replaced by API calls, with data fetching managed by React Query and sensitive fields encrypted at rest per HIPAA requirements.

---

## What I Would Add in Production

- **React Query** for server state, caching, and background refetching
- **Redux Toolkit** for shared auth state and cross-view notifications  
- **React Router** for deep-linkable routes with route-level access guards
- **Jest + React Testing Library** unit tests for hooks and components
- **Storybook** component catalogue
- **WCAG 2.1 AA** full accessibility audit pass
- Real auth via JWT with role claims, replacing the demo role picker

---

## Related Experience

This project was built to complement my professional work on the **AMPA Healthcare Application** at [23 Ventures](https://23ventures.com), where I:

- Architected an offline-first React Native mobile app with local storage sync
- Built the production version of this admin portal (React JS + Ant Design) with real RBAC and HIPAA-compliant data handling
- Integrated secure API layers using Axios and Redux for state management

---

## License

MIT
