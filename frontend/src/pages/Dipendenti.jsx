import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Mail, Wallet, Calendar, Briefcase, User } from 'lucide-react';
import api from '../api/axiosConfig.js'; // Assicurati che punti al tuo axiosConfig

const Dipendenti = () => {
  const { id } = useParams(); // Prende l'ID dall'URL (es. /dipendenti/1)
  const navigate = useNavigate();
  const [dipendente, setDipendente] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDettaglio = async () => {
      try {
        const response = await api.get(`/dipendenti/${id}`);
        setDipendente(response.data);
      } catch (error) {
        console.error("Errore nel recupero del dipendente:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchDettaglio();
  }, [id]);

  if (loading) return <div className="flex justify-center p-20 font-bold text-slate-600">Caricamento profilo...</div>;
  if (!dipendente) return <div className="text-center p-20 text-red-500">Dipendente non trovato.</div>;

  return (
    <div className="max-w-4xl mx-auto animate-fadeIn">
      {/* Pulsante Torna Indietro */}
      <button 
        onClick={() => navigate('/dipendenti')}
        className="flex items-center gap-2 text-slate-500 hover:text-blue-600 transition mb-6"
      >
        <ArrowLeft size={20} /> Torna alla lista
      </button>

      <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
        {/* Header Profilo */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-8 text-white">
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/30 shadow-inner">
              <User size={48} className="text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold">{dipendente.nome} {dipendente.cognome}</h1>
              <p className="text-blue-100 text-lg flex items-center gap-2 mt-1">
                <Briefcase size={18} /> {dipendente.ruolo || 'Ruolo non specificato'}
              </p>
            </div>
          </div>
        </div>

        {/* Info Cards */}
        <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
            <div className="p-3 bg-blue-100 text-blue-600 rounded-xl"><Mail size={24}/></div>
            <div>
              <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Email Aziendale</p>
              <p className="text-slate-700 font-medium">{dipendente.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
            <div className="p-3 bg-emerald-100 text-emerald-600 rounded-xl"><Wallet size={24}/></div>
            <div>
              <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Stipendio Annuo</p>
              <p className="text-slate-700 font-medium">€ {dipendente.stipendio?.toLocaleString() || '0'}</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
            <div className="p-3 bg-amber-100 text-amber-600 rounded-xl"><Calendar size={24}/></div>
            <div>
              <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Data Assunzione</p>
              <p className="text-slate-700 font-medium">{dipendente.dataAssunzione || 'Non disponibile'}</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
            <div className="p-3 bg-purple-100 text-purple-600 rounded-xl"><Building2 size={24} /></div>
            <div>
              <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Reparto</p>
              <p className="text-slate-700 font-medium">{dipendente.reparto?.nome || 'Nessun reparto'}</p>
            </div>
          </div>
        </div>

        {/* Footer con Azioni */}
        <div className="p-8 bg-slate-50 border-t border-slate-100 flex justify-end gap-4">
          <button className="px-6 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-white transition">
            Modifica Dati
          </button>
          <button className="px-6 py-2 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 transition font-semibold">
            Elimina Profilo
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dipendenti;