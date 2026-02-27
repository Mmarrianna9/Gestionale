import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, Building2, ChevronRight } from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();
  
  const menuItems = [
    { path: '/', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { path: '/dipendenti', label: 'Dipendenti', icon: <Users size={20} /> },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col fixed h-full shadow-2xl z-50">
      <div className="p-8">
        <div className="flex items-center gap-3 text-white">
          <div className="bg-indigo-600 p-2 rounded-lg">
            <Building2 size={24} />
          </div>
          <span className="text-xl font-black tracking-tight uppercase">Industria<span className="text-indigo-500">Tech</span></span>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-2">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center justify-between p-4 rounded-xl transition-all duration-200 group ${
              location.pathname === item.path 
                ? 'bg-indigo-600 text-white shadow-lg' 
                : 'hover:bg-slate-800 hover:text-white'
            }`}
          >
            <div className="flex items-center gap-4">
              {item.icon}
              <span className="font-semibold">{item.label}</span>
            </div>
            {location.pathname === item.path && <ChevronRight size={16} />}
          </Link>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;