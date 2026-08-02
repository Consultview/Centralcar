import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import Sidebar from './pages/componentes/Sidebar';
import Home from './pages/home/ServiceHome';
import LavagemHome from './pages/lavagens/LavagemHome';
import AgendaHome from './pages/agenda/AgendaHome';
import Login from './pages/login/Login';
import DashCliente from './pages/lavagens/DashCliente';
import NaoDisponivel from './pages/home/NaoDisponivel';
import Sobre from './pages/sobre/Sobre'; 
import Footer from './pages/footer/Footer';
import InstallPWA from './pages/componentes/InstallPWA';



export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const toggleMenu = () => setIsMenuOpen(prev => !prev);

  useEffect(() => {
    const savedSession = localStorage.getItem('centralcar_session');
    if (savedSession) {
      setUser(JSON.parse(savedSession));
    }
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        Carregando...
      </div>
    );
  }

  // Se NÃO estiver logado
  if (!user) {
    return (
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login setUser={setUser} />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    );
  }

  // Se ESTIVER logado
  return (
    <BrowserRouter>

    
      <div className="app-main-layout" style={{ position: 'relative', minHeight: '100vh', width: '100%', overflowX: 'hidden' }}>
        
        <Sidebar
          isOpen={isMenuOpen}
          toggleMenu={toggleMenu}
          user={user}
        />

        <main className="app-content" style={{ width: '100%', minHeight: '100vh', padding: '20px', boxSizing: 'border-box' }}>
          <Routes>
            {/* PAINEL PRINCIPAL */}
            <Route
              path="/dashboard"
              element={user.perfil === 'admin' ? <Home /> : <Navigate to="/lavagens" replace />}
            />

            {/* LAVAGENS */}
            <Route
              path="/lavagens"
              element={user.perfil === 'admin' ? <LavagemHome /> : <DashCliente />}
            />

            {/* AGENDAMENTOS */}
            <Route
              path="/agendahome"
              element={user.perfil === 'admin' ? <AgendaHome /> : <Navigate to="/nao-disponivel" replace />}
            />

            {/* PÁGINA SOBRE A CENTRAL CAR (INTEGRADA AQUI) */}
            <Route path="/sobre" element={<Sobre />} />

            {/* TELAS EM DESENVOLVIMENTO */}
            <Route path="/clientes" element={<NaoDisponivel />} />
            <Route path="/veiculos" element={<NaoDisponivel />} />
            <Route path="/lavadores" element={<NaoDisponivel />} />
            <Route path="/financeiro" element={<NaoDisponivel />} />
            <Route path="/produtos" element={<NaoDisponivel />} />
            <Route path="/relatorios" element={<NaoDisponivel />} />
            <Route path="/configuracoes" element={<NaoDisponivel />} />
            <Route path="/ajuda" element={<NaoDisponivel />} />

            {/* ROTA PADRÃO DE AVISO */}
            <Route path="/nao-disponivel" element={<NaoDisponivel />} />

            {/* REDIRECIONAMENTO COM BASE NO PERFIL */}
            <Route
              path="*"
              element={<Navigate to={user.perfil === 'admin' ? '/dashboard' : '/lavagens'} replace />}
            />
          </Routes>
        </main>
      </div>
		
      <Footer />
      <InstallPWA />
    </BrowserRouter>
  );
}
