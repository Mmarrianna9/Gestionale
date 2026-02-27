import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { UserPlus, Eye, Trash2 } from 'lucide-react';
import api from '../api';

const ListaDipendenti = () => {
  const [dipendenti, setDipendenti] = useState([]);

  useEffect(() => {
    api.get('/dipendenti').then(res => setDipendenti(res.data));
  }, []);

  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-slate-800">Anagrafica Personale</h2>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700">
          <UserPlus size={18} /> Aggiungi
        </button>
      </div>
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-slate-50 text-slate-600 uppercase text-sm border-b">
            <th className="p-4">Nome</th>
            <th className="p-4">Ruolo</th>
            <th className="p-4">Email</th>
            <th className="p-4 text-center">Azioni</th>
          </tr>
        </thead>
        <tbody>
          {dipendenti.map(d => (
            <tr key={d.id} className="border-b hover:bg-slate-50">
              <td className="p-4 font-medium">{d.nome} {d.cognome}</td>
              <td className="p-4"><span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs uppercase font-bold">{d.ruolo}</span></td>
              <td className="p-4 text-slate-600">{d.email}</td>
              <td className="p-4 flex justify-center gap-3">
                <Link to={`/dipendenti/${d.id}`} className="text-blue-500 hover:text-blue-700"><Eye size={18}/></Link>
                <button className="text-red-500 hover:text-red-700"><Trash2 size={18}/></button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ListaDipendenti;