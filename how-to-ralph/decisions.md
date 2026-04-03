# Decisions

**`create-react-router` scaffold** — Provides React Router v7 + Vite + Tailwind v4 out of the box, minimal config needed. Rejected: manual Vite setup (more work, same result).

**shadcn/ui default theme** — Ships with accessible components and clean design tokens. Rejected: custom component library (too much effort for MVP), Material UI (heavier, different aesthetic).

**Sidebar layout** — Sidebar nav with content area. Simple, standard pattern for dashboard apps. Rejected: top nav (less room for future nav items).

**Layout route wrapping all pages** — Single layout route in routes.ts wraps all pages with shared sidebar. Rejected: per-page layout duplication.
