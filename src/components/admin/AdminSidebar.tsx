import { NavLink, useNavigate } from "react-router-dom";
import { LayoutDashboard, BarChart3, LogOut, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

interface AdminSidebarProps {
  onLogout: () => void;
}

const AdminSidebar = ({ onLogout }: AdminSidebarProps) => {
  const navigate = useNavigate();

  const links = [
    { to: "/dashboard", label: "Registrations", icon: LayoutDashboard },
    { to: "/analytics", label: "Analytics", icon: BarChart3 },
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-64 min-h-screen flex-col bg-sidebar text-sidebar-foreground border-r border-sidebar-border" aria-label="Admin sidebar">
        <div className="p-6 border-b border-sidebar-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-sidebar-accent flex items-center justify-center">
              <Shield className="w-5 h-5 text-sidebar-primary" />
            </div>
            <div>
              <h1 className="font-display text-base font-bold text-sidebar-primary leading-tight">IKELGA</h1>
              <p className="text-[11px] text-sidebar-foreground/70 leading-tight">Admin Portal</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-sidebar-accent text-sidebar-accent-foreground"
                    : "text-sidebar-foreground/80 hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground"
                }`
              }
            >
              <link.icon className="w-4 h-4" />
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-sidebar-border">
          <Button
            variant="ghost"
            className="w-full justify-start gap-3 text-sidebar-foreground/80 hover:text-sidebar-accent-foreground hover:bg-sidebar-accent/50"
            onClick={() => { onLogout(); navigate("/"); }}
          >
            <LogOut className="w-4 h-4" /> Logout
          </Button>
        </div>
      </aside>

      {/* Mobile Top Bar */}
      <header className="md:hidden flex items-center justify-between p-4 bg-sidebar text-sidebar-foreground border-b border-sidebar-border">
        <div className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-sidebar-primary" />
          <span className="font-display font-bold text-sm text-sidebar-primary">IKELGA Admin</span>
        </div>
        <div className="flex gap-2">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `p-2 rounded-md transition-colors ${isActive ? "bg-sidebar-accent" : "hover:bg-sidebar-accent/50"}`
              }
              aria-label={link.label}
            >
              <link.icon className="w-4 h-4" />
            </NavLink>
          ))}
          <Button variant="ghost" size="sm" onClick={() => { onLogout(); navigate("/"); }} className="p-2 text-sidebar-foreground/80">
            <LogOut className="w-4 h-4" />
          </Button>
        </div>
      </header>
    </>
  );
};

export default AdminSidebar;
