import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import Componenti
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';

// Import Pagine
import Dashboard from './pages/Dashboard';
import ListaDipendenti from './pages/ListaDipendenti';
import Dipendenti from './pages/Dipendenti';
import DettaglioProgetto from './pages/X';

function App() {
  return (
    <Router>
      <div className="flex min-h-screen bg-slate-50 font-sans text-slate-900">
        
        {/* Sidebar Fissa a sinistra */}
        <Sidebar />

        {/* Contenuto a destra (ml-64 sposta il contenuto per non coprire la sidebar) */}
        <div className="flex-1 ml-64 flex flex-col">
          
          {/* Navbar superiore */}
          <Navbar />

          {/* Area centrale delle Pagine */}
          <main className="p-8">
            <div className="max-w-7xl mx-auto">
              <Routes>
                {/* Homepage e Statistiche */}
                <Route path="/" element={<Dashboard />} />

                {/* Sezione Dipendenti */}
                <Route path="/dipendenti" element={<ListaDipendenti />} />
                <Route path="/dipendenti/:id" element={<Dipendenti />} />

                {/* Sezione Progetti */}
                <Route path="/progetti/:id" element={<DettaglioProgetto />} />

                {/* Pagina Errore 404 */}
                <Route path="*" element={
                  <div className="flex flex-col items-center justify-center h-[60vh] text-center">
                    <h1 className="text-8xl font-black text-slate-200">404</h1>
                    <p className="text-slate-500 text-xl mt-4">Ops! Pagina non trovata.</p>
                  </div>
                } />
              </Routes>
            </div>
          </main>
          
        </div>
      </div>
    </Router>
  );
}

export default App;
