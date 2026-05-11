import { NavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Globe,
  ShieldAlert,
  Microscope,
  HeartPulse,
  Users,
  GitBranch,
  Activity,
} from "lucide-react";

const navItems = [
  { to: "/", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/landscape", icon: Globe, label: "Cancer Landscape" },
  { to: "/risk", icon: ShieldAlert, label: "Risk Prediction" },
  { to: "/cancer-type", icon: Microscope, label: "Cancer Type" },
  { to: "/treatment", icon: HeartPulse, label: "Treatment & Survival" },
  { to: "/segmentation", icon: Users, label: "Segmentation" },
  { to: "/recurrence", icon: GitBranch, label: "Recurrence & Pathways" },
];

const AppSidebar = () => {
  const location = useLocation();

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 bg-sidebar border-r border-sidebar-border flex flex-col">
      <div className="p-5 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-sidebar-primary flex items-center justify-center">
            <Activity className="w-5 h-5 text-sidebar-primary-foreground" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-sidebar-primary-foreground tracking-tight">
              CancerCare AI
            </h1>
            <p className="text-[10px] text-sidebar-foreground/60 uppercase tracking-widest">
              Detection to Recovery
            </p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.to;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 ${
                isActive
                  ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-md"
                  : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              }`}
            >
              <item.icon className="w-4 h-4 flex-shrink-0" />
              {item.label}
            </NavLink>
          );
        })}
      </nav>

      <div className="p-4 border-t border-sidebar-border">
        <div className="text-[10px] text-sidebar-foreground/40 uppercase tracking-widest">
          v1.0 · Student Project
        </div>
      </div>
    </aside>
  );
};

export default AppSidebar;
