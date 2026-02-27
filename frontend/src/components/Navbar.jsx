import React from 'react';
import { useLocation } from 'react-router-dom';
import { Search, Bell, UserCircle, Settings } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();

  // Funzione per generare il titolo in base al percorso URL
  const getTitle = () => {
    const path = location.pathname;
    if (path === '/') return 'Dashboard Panoramica';
    if (path.includes('/dipendenti')) return 'Gestione Personale';
    if (path.includes('/progetti')) return 'Dettaglio Progetto';
    return 'Area Gestionale';
  };

  return (
    <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-100 px-8 flex items-center justify-between sticky top-0 z-40">
      
      {/* Titolo Dinamico */}
      <div>
        <h2 className="text-xl font-bold text-slate-800 tracking-tight">
          {getTitle()}
        </h2>
        <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">
          Benvenuto, Amministratore
        </p>
      </div>

      {/* Azioni Destra */}
      <div className="flex items-center gap-6">
        
        {/* Search Bar (Estetica) */}
        <div className="hidden md:flex items-center gap-3 bg-slate-50 border border-slate-100 px-4 py-2 rounded-2xl focus-within:ring-2 focus-within:ring-indigo-500/20 transition-all">
          <Search size={18} className="text-slate-400" />
          <input 
            type="text" 
            placeholder="Cerca dati..." 
            className="bg-transparent border-none outline-none text-sm text-slate-600 w-48"
          />
        </div>

        <div className="flex items-center gap-3 border-l border-slate-100 pl-6">
          <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-colors relative">
            <Bell size={22} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
          </button>
          
          <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-xl transition-colors">
            <Settings size={22} />
          </button>

          <div className="flex items-center gap-3 ml-2 cursor-pointer group">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold text-slate-700 group-hover:text-indigo-600 transition-colors">Admin User</p>
              <p className="text-[10px] text-slate-400 font-bold uppercase">Supervisione</p>
            </div>
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
              <UserCircle size={24} />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;