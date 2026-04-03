import { NavLink, Outlet } from "react-router";
import { Toaster } from "sonner";

const navItems = [
  { to: "/", label: "Bilans" },
  { to: "/settings", label: "Paramètres" },
];

export default function AppLayout() {
  return (
    <div className="flex h-screen">
      <aside className="w-56 border-r border-border bg-sidebar flex flex-col">
        <div className="p-4 border-b border-border">
          <h1 className="text-lg font-bold text-sidebar-foreground">
            Kiosk Carbon
          </h1>
        </div>
        <nav className="flex-1 p-2 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `block px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-sidebar-accent text-sidebar-accent-foreground"
                    : "text-sidebar-foreground hover:bg-sidebar-accent/50"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <main className="flex-1 overflow-auto bg-background">
        <Outlet />
      </main>
      <Toaster position="bottom-right" richColors />
    </div>
  );
}
