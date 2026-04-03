import { useState } from "react";
import { NavLink, Outlet } from "react-router";
import { Toaster } from "sonner";
import { MenuIcon, XIcon } from "lucide-react";

const navItems = [
  { to: "/", label: "Bilans" },
  { to: "/settings", label: "Paramètres" },
];

export default function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen">
      {/* Mobile header */}
      <div className="fixed top-0 left-0 right-0 z-30 flex items-center gap-3 border-b border-border bg-sidebar p-3 md:hidden">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="text-sidebar-foreground cursor-pointer"
        >
          {sidebarOpen ? <XIcon className="size-5" /> : <MenuIcon className="size-5" />}
        </button>
        <h1 className="text-lg font-bold text-sidebar-foreground">Kiosk Carbon</h1>
      </div>

      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/30 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-20 w-56 border-r border-border bg-sidebar flex flex-col transition-transform md:static md:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-4 border-b border-border hidden md:block">
          <h1 className="text-lg font-bold text-sidebar-foreground">
            Kiosk Carbon
          </h1>
        </div>
        <nav className="flex-1 p-2 space-y-1 mt-14 md:mt-0">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              onClick={() => setSidebarOpen(false)}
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
      <main className="flex-1 overflow-auto bg-background pt-14 md:pt-0">
        <Outlet />
      </main>
      <Toaster position="bottom-right" richColors />
    </div>
  );
}
