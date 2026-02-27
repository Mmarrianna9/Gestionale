import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, DollarSign, Users, Briefcase, CheckCircle2, Clock } from 'lucide-react';
import api from '../api/axiosConfig.js';

const DettaglioProgetto = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [progetto, setProgetto] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProgetto = async () => {
      try {
        // Chiamata al backend Spring Boot porta 8081
        const response = await api.get(`/progetti/${id}`);
        setProgetto(response.data);
      } catch (error) {
        console.error("Errore nel recupero del progetto:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProgetto();
  }, [id]);

  if (loading) return <div className="flex justify-center items-center h-64 font-bold text-slate-500">Caricamento progetto in corso...</div>;
  if (!progetto) return <div className="text-center p-20 text-red-500 bg-red-50 rounded-xl">Progetto non trovato nel database.</div>;

  return (
    <div className="max-w-6xl mx-auto animate-in fade-in duration-500">
      {/* Top Bar */}
      <div className="flex justify-between items-center mb-8">
        <button 
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 font-medium transition"
        >
          <ArrowLeft size={20} /> Torna alla Dashboard
        </button>
        <div className="flex gap-3">
          <span className="bg-indigo-100 text-indigo-700 px-4 py-1.5 rounded-full text-sm font-bold flex items-center gap-2">
            <Clock size={16} /> In Corso
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* INFO PRINCIPALI (Sinistra) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h1 className="text-4xl font-black text-slate-900 mb-2">{progetto.nome}</h1>
                <p className="text-slate-500 text-lg">Codice Progetto: #PRJ-{progetto.id}</p>
              </div>
              <div className="p-4 bg-indigo-50 rounded-2xl text-indigo-600">
                <Briefcase size={32} />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
              <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Budget Totale</p>
                <div className="flex items-center gap-2 text-3xl font-bold text-slate-800">
                  <DollarSign className="text-emerald-500" size={28} />
                  {progetto.budget?.toLocaleString('it-IT', { style: 'currency', currency: 'EUR' })}
                </div>
              </div>
              <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Data Scadenza</p>
                <div className="flex items-center gap-2 text-3xl font-bold text-slate-800">
                  <Calendar className="text-blue-500" size={28} />
                  {progetto.dataFine || 'Da definire'}
                </div>
              </div>
            </div>
          </div>

          {/* Dettagli Reparto */}
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center">
                <Users size={24} />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase">Reparto Responsabile</p>
                <p className="text-lg font-extrabold text-slate-800">{progetto.reparto?.nome || 'Nessun Reparto'}</p>
              </div>
            </div>
            <button className="text-indigo-600 font-bold hover:underline">Vedi Reparto</button>
          </div>
        </div>

        {/* TEAM (Destra) */}
        <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 h-fit">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <Users size={22} className="text-indigo-600" /> Team
            </h3>
            <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-lg text-xs font-bold">
              {progetto.dipendenti?.length || 0} Membri
            </span>
          </div>

          <div className="space-y-4">
            {progetto.dipendenti && progetto.dipendenti.length > 0 ? (
              progetto.dipendenti.map((d) => (
                <div 
                  key={d.id} 
                  onClick={() => navigate(`/dipendenti/${d.id}`)}
                  className="group flex items-center gap-4 p-3 rounded-2xl hover:bg-indigo-50 cursor-pointer transition-all border border-transparent hover:border-indigo-100"
                >
                  <div className="w-12 h-12 bg-slate-900 text-white rounded-full flex items-center justify-center font-bold shadow-md group-hover:scale-110 transition-transform">
                    {d.nome[0]}{d.cognome[0]}
                  </div>
                  <div>
                    <p className="font-bold text-slate-800 group-hover:text-indigo-700 transition-colors">{d.nome} {d.cognome}</p>
                    <p className="text-xs text-slate-500 uppercase font-semibold">{d.ruolo}</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-10">
                <p className="text-slate-400 italic text-sm">Nessun dipendente assegnato.</p>
              </div>
            )}
          </div>

          <button className="w-full mt-10 py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition shadow-lg shadow-indigo-200">
            Gestisci Team
          </button>
        </div>

      </div>
    </div>
  );
};

export default DettaglioProgetto;