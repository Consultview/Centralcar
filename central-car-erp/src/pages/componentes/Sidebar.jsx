import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import logoYellow from '../../assets/Logoyellow.jpg'; // Importação da logo amarela de assets
import './sidebar.css';

export default function Sidebar({ isOpen, toggleMenu, user }) { // Adicionado 'user' aqui para ler o perfil
  const navigate = useNavigate();

  const allMenuItems = [
    { id: 'lava', path: '/lavagens', label: 'Lavagens' },
    { id: 'clie', path: '/clientes', label: 'Clientes' },
    { id: 'veic', path: '/veiculos', label: 'Veículos' },
    { id: 'lavd', path: '/lavadores', label: 'Lavadores' },
    { id: 'agen', path: '/agendahome', label: 'Agendamentos' },
    { id: 'fina', path: '/financeiro', label: 'Financeiro' },
    { id: 'prod', path: '/produtos', label: 'Produtos' },
    { id: 'rela', path: '/relatorios', label: 'Relatórios' },
    { id: 'conf', path: '/configuracoes', label: 'Configurações' },
    { id: 'ajud', path: '/ajuda', label: 'Ajuda' },
    { id: 'home', path: '/sobre', label: 'Sobre' },
  ];

  // FILTRO SEGURO: Se for cliente, não renderiza nenhum link de navegação na lista
  const menuItemsVisiveis = user?.perfil === 'admin' ? allMenuItems : [];

  const handleLogout = () => {
    localStorage.removeItem('centralcar_session');
    window.location.href = '/login';
  };

  return (
    <>
      {/* Botão de Hambúrguer Moderno e Animado */}
      <button
        className={`sidebar-toggle-btn ${isOpen ? 'open' : ''}`}
        onClick={toggleMenu}
        aria-label="Menu"
      >
        <div className="hamburger-icon">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </button>

      {/* Camada de fundo escuro (Overlay) */}
      <div
        className={`sidebar-overlay ${isOpen ? 'active' : ''}`}
        onClick={toggleMenu}
      />

      {/* Painel Lateral */}
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '15px 20px' }}>
          <div
            className="sidebar-logo"
            onClick={() => {
              if (user?.perfil === 'admin') navigate('/');
              if (isOpen) toggleMenu();
            }}
            style={{ cursor: 'pointer', display: 'flex', alignItems: 'center' }}
          >
            {/* AJUSTADO: Tamanho dobrado para 90px para dar destaque imponente na barra lateral */}
            <img 
              src={logoYellow} 
              alt="Central Car Logo" 
              style={{ width: '150px', height: 'auto', borderRadius: '8px', objectFit: 'contain', margin: '5px 0' }} 
            />
          </div>
          <button className="sidebar-close-btn" onClick={toggleMenu}>✕</button>
        </div>

        <nav className="sidebar-nav">
          {/* Mapeia apenas os itens visíveis permitidos pelo perfil */}
          {menuItemsVisiveis.map((item) => (
            <NavLink
              key={item.id}
              to={item.path}
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
              onClick={() => { if (isOpen) toggleMenu(); }}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button onClick={handleLogout} className="logout-btn">
            Sair do Sistema
          </button>
          <div className="sys-info">
            <div>VERSÃO</div><div>1.0.0</div>
            <div>LICENÇA</div><div>ENTERPRISE</div>
            <div>AMBIENTE</div><div>PRODUCTION</div>
          </div>
        </div>
      </aside>
    </>
  );
}
