import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  UsersRound, 
  Boxes, 
  FileCheck2, 
  TrendingUp, 
  Settings, 
  LogOut 
} from 'lucide-react';

function Sidebar({ role }) {
  // Role-based link visibility
  const links = [
    { name: 'Dashboard', path: '/admin', icon: <LayoutDashboard size={18} />, roles: ['Admin', 'Sales', 'Accountant', 'Store Manager'] },
    { name: 'Leads (CRM)', path: '/admin/leads', icon: <UsersRound size={18} />, roles: ['Admin', 'Sales'] },
    { name: 'Inventory (ERP)', path: '/admin/inventory', icon: <Boxes size={18} />, roles: ['Admin', 'Store Manager'] },
    { name: 'Sales & Billing', path: '/admin/sales', icon: <FileCheck2 size={18} />, roles: ['Admin', 'Sales', 'Accountant'] },
    { name: 'Reports', path: '/admin/reports', icon: <TrendingUp size={18} />, roles: ['Admin', 'Accountant'] },
    { name: 'Settings & Logs', path: '/admin/settings', icon: <Settings size={18} />, roles: ['Admin', 'Sales', 'Accountant', 'Store Manager'] }
  ];

  const visibleLinks = links.filter(link => link.roles.includes(role));

  return (
    <aside className="w-64 glass-panel dark:glass-panel-dark border-r flex flex-col justify-between h-full z-20 no-print">
      
      {/* Brand logo */}
      <div className="p-6 border-b dark:border-slate-800">
        <div className="flex items-center space-x-2">
          <span className="h-8 w-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold text-lg">S</span>
          <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">SILIFIX ERP</span>
        </div>
        <p className="text-[10px] text-slate-400 mt-1 uppercase tracking-widest font-semibold">Manufacturing Portal</p>
      </div>

      {/* Nav Links */}
      <div className="flex-1 py-6 px-4 space-y-1.5 overflow-y-auto">
        {visibleLinks.map(link => (
          <NavLink
            key={link.name}
            to={link.path}
            end={link.path === '/admin'}
            className={({ isActive }) => 
              `flex items-center space-x-3 px-4 py-2.5 rounded-xl text-sm font-bold transition-all duration-150 ${
                isActive 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' 
                  : 'text-slate-650 dark:text-slate-350 hover:bg-slate-100 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-white'
              }`
            }
          >
            {link.icon}
            <span>{link.name}</span>
          </NavLink>
        ))}
      </div>

      {/* Footer / Logout */}
      <div className="p-4 border-t dark:border-slate-855">
        <NavLink 
          to="/"
          className="flex items-center space-x-3 px-4 py-2.5 rounded-xl text-sm font-bold text-red-600 dark:text-red-400 hover:bg-red-500/10 transition"
        >
          <LogOut size={18} />
          <span>Exit ERP Portal</span>
        </NavLink>
      </div>

    </aside>
  );
}

export default Sidebar;
