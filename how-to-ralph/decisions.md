# Decisions

**`create-react-router` scaffold** — Provides React Router v7 + Vite + Tailwind v4 out of the box, minimal config needed. Rejected: manual Vite setup (more work, same result).

**shadcn/ui default theme** — Ships with accessible components and clean design tokens. Rejected: custom component library (too much effort for MVP), Material UI (heavier, different aesthetic).

**Sidebar layout** — Sidebar nav with content area. Simple, standard pattern for dashboard apps. Rejected: top nav (less room for future nav items).

**Layout route wrapping all pages** — Single layout route in routes.ts wraps all pages with shared sidebar. Rejected: per-page layout duplication.

**Zustand for state management** — Minimal boilerplate, simple API, no provider wrapper needed. Rejected: React Context (more boilerplate with reducers/providers), Redux (overkill for MVP).

**Simplified scope mapping (scope 1 & 3 only)** — For MVP, categories map to scope 1 (énergie fixe/mobile) or scope 3 (all others). Scope 2 (electricity purchased) omitted to keep data model simple. Rejected: full BEGES scope mapping (adds complexity, not needed for UX validation).

**Sonner for toast notifications** — Lightweight, zero-config toast library with good defaults and rich toast variants. Rejected: react-hot-toast (less styling options), react-toastify (heavier, more config needed).

**Recharts for bar chart** — Lightweight, composable charting library with good React 19 support and responsive containers. Rejected: chart.js (heavier, canvas-based, less React-idiomatic), visx (lower-level, more code for simple charts), d3 directly (overkill for a single bar chart).

**Popover + cmdk combobox for emission factor search** — Uses existing shadcn/ui Popover + Command components to create a searchable dropdown. Search matches across name, value, unit, location, and arborescence fields. Rejected: external combobox library (unnecessary dependency), basic Select with filter (cmdk already installed and provides better UX).
