import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function NaoDisponivel() {
  const navigate = useNavigate();

  return (
    <main style={{ fontFamily: 'Segoe UI, sans-serif', backgroundColor: '#f8fafc', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '24px', boxSizing: 'border-box' }}>
      
      {/* CABEÇALHO PADRÃO */}
      <header style={{ textAlign: 'center', marginBottom: '24px' }}>
        <h2 style={{ margin: 0, fontSize: '26px', fontWeight: '800', letterSpacing: '0.5px' }}>
          <span style={{ color: '#0f172a' }}>CENTRAL-CAR</span>{' '}
          <span style={{ color: '#2563eb' }}>ERP</span>
        </h2>
      </header>

      {/* CARD DE AVISO AMIGÁVEL */}
      <div style={{ backgroundColor: 'white', padding: '32px', borderRadius: '16px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', maxWidth: '400px', width: '100%', textAlign: 'center', borderTop: '4px solid #ef4444', boxSizing: 'border-box' }}>
        <div style={{ fontSize: '48px', marginBottom: '12px' }}>🔒</div>
        <h3 style={{ margin: '0 0 8px 0', color: '#1e293b', fontSize: '20px', fontWeight: '700' }}>Módulo Não Disponível</h3>
        <p style={{ margin: '0 0 24px 0', color: '#64748b', fontSize: '14px', lineHeight: '1.5' }}>
          Seu perfil de usuário atual não possui permissões suficientes para visualizar esta página.
        </p>
        
        {/* BOTÃO ÚNICO PARA VOLTAR */}
        <button 
          type="button" 
          onClick={() => navigate(-1)} 
          style={{ width: '100%', padding: '12px', fontSize: '14px', fontWeight: '700', borderRadius: '8px', cursor: 'pointer', backgroundColor: '#f1f5f9', color: '#475569', border: '1px solid #cbd5e1', transition: 'background 0.2s' }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#e2e8f0'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#f1f5f9'}
        >
          ⬅️ Voltar para a Página Anterior
        </button>
      </div>

    </main>
  );
}
