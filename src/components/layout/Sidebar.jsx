import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  MonitorSmartphone, 
  ScanLine,
  Activity,
  PackageOpen,
  Store,
  Leaf,
  Bell,
  Settings
} from 'lucide-react';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
  { icon: MonitorSmartphone, label: 'My Devices', path: '/devices' },
  { icon: ScanLine, label: 'Scan Device', path: '/scan-device' },
  { icon: Activity, label: 'Diagnostics', path: '/diagnostics' }, // Placeholder for technician or general
  { icon: PackageOpen, label: 'Recovery', path: '/recovery' },
  { icon: Store, label: 'Marketplace', path: '/marketplace' },
  { icon: Leaf, label: 'Impact', path: '/impact' },
];

export function Sidebar() {
  return (
    <aside className="w-64 bg-primary text-white hidden md:flex flex-col h-full border-r border-slate-800">
      <div className="p-6">
        <div className="flex items-center gap-2">
          <Leaf className="w-8 h-8 text-emerald-500" />
          <span className="text-2xl font-bold tracking-tight">E2B</span>
        </div>
        <p className="text-xs text-slate-400 mt-1">Lifecycle Intelligence</p>
      </div>

      <nav className="flex-1 px-4 space-y-1 mt-4 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive 
                  ? 'bg-primary-light text-white' 
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`
            }
          >
            <item.icon className="w-5 h-5" />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800 space-y-1">
        <NavLink
          to="/notifications"
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              isActive ? 'bg-primary-light text-white' : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`
          }
        >
          <Bell className="w-5 h-5" />
          Notifications
        </NavLink>
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              isActive ? 'bg-primary-light text-white' : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`
          }
        >
          <Settings className="w-5 h-5" />
          Settings
        </NavLink>
      </div>
    </aside>
  );
}
