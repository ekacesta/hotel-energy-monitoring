
import {
  LayoutDashboard,
  Zap,
  Droplets,
  History,
  Box,
  Activity,
} from "lucide-react";

import { NavLink } from "react-router-dom";

const menuItems = [
  {
    name: "Dashboard Overview",
    path: "/",
    icon: LayoutDashboard,
  },
  {
    name: "Energy Monitoring",
    path: "/energy",
    icon: Zap,
  },
  {
    name: "Utilities Monitoring",
    path: "/utilities",
    icon: Droplets,
  },
  {
    name: "Historical Data",
    path: "/historical",
    icon: History,
  },
  {
    name: "3D Digital Twin",
    path: "/digital-twin",
    icon: Box,
  },
];

export default function Sidebar() {
  return (
    <aside className="flex min-h-screen w-64 shrink-0 flex-col border-r border-slate-800 bg-[#0A1020] text-white">

      {/* BRAND */}
      <div className="flex h-20 items-center gap-3 border-b border-slate-800 px-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-500/10">
          <Activity className="h-6 w-6 text-cyan-400" />
        </div>

        <div>
          <h2 className="text-sm font-bold tracking-wider">
            HOTEL SCADA
          </h2>
          <p className="text-[10px] tracking-widest text-slate-500">
            MONITORING SYSTEM
          </p>
        </div>
      </div>

      {/* NAVIGATION */}
      <div className="px-4 py-6">
        <p className="mb-4 px-3 text-[10px] font-bold tracking-[0.2em] text-slate-500">
          MAIN MENU
        </p>

        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition-all ${
                    isActive
                      ? "border border-cyan-500/20 bg-cyan-500/10 font-semibold text-cyan-400"
                      : "text-slate-400 hover:bg-slate-800/70 hover:text-white"
                  }`
                }
              >
                <Icon size={18} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* SYSTEM STATUS */}
      <div className="mt-auto border-t border-slate-800 p-5">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
          <span className="text-xs font-semibold text-emerald-400">
            SYSTEM ONLINE
          </span>
        </div>

        <p className="mt-2 text-[10px] text-slate-500">
          Hotel Energy Management
        </p>
      </div>

    </aside>
  );
}
