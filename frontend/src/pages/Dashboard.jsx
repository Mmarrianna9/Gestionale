import React, { useEffect, useState } from 'react';
import { Users, Briefcase, TrendingUp, Building2 } from 'lucide-react';
import api from '../api/axiosConfig.js';

const Dashboard = () => {
  const [stats, setStats] = useState({ dipendenti: 0, progetti: 0, budget: 0 });

  useEffect(() => {
    // Qui dovresti avere degli endpoint che ritornano i conteggi
    const fetchData = async () => {
      try {
        const dip = await api.get('/dipendenti');
        const proj = await api.get('/progetti');
        const totalBudget = proj.data.reduce((acc, curr) => acc + curr.budget, 0);
        setStats({
          dipendenti: dip.data.length,
          progetti: proj.data.length,
          budget: totalBudget
        });
      } catch (err) { console.error(err); }
    };
    fetchData();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold text-slate-800 mb-8">Dashboard Gestionale</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Dipendenti" value={stats.dipendenti} icon={Users} color="bg-blue-500" />
        <StatCard title="Progetti Attivi" value={stats.progetti} icon={Briefcase} color="bg-emerald-500" />
        <StatCard title="Budget Totale" value={`€ ${stats.budget}`} icon={TrendingUp} color="bg-amber-500" />
      </div>
    </div>
  );
};

const StatCard = ({ title, value, icon: Icon, color }) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center justify-between">
    <div>
      <p className="text-sm text-slate-500 font-semibold uppercase">{title}</p>
      <h3 className="text-3xl font-bold text-slate-800">{value}</h3>
    </div>
    <div className={`p-4 rounded-lg ${color} text-white`}>
      <Icon size={24} />
    </div>
  </div>
);

export default Dashboard;