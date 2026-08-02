import React, { useEffect, useState } from 'react';
import { supabase } from '../supabase/SupabaseClient';
import './dashcliente.css'; // Reutiliza o mesmo CSS para manter a identidade visual

export default function DashCliente() {
  const [lavagens, setLavagens] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [filtroStatusTab, setFiltroStatusTab] = useState('TODOS');

  const buscarLavagens = async () => {
    try {
      setCarregando(true);
      const { data, error } = await supabase
        .from('lavagens')
        .select('*')
        .order('criado_em', { ascending: false });
      if (error) throw error;
      setLavagens(data || []);
    } catch (error) {
      console.error('Erro ao buscar dados do Supabase:', error);
    } finally {
      setCarregando(false);
    }
  };

  useEffect(() => {
    buscarLavagens();
    const canal = supabase.channel('lavagens_mudancas_publico')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'lavagens' }, () => { buscarLavagens(); })
      .subscribe();
    return () => { supabase.removeChannel(canal); };
  }, []);

  // Funções de Mascaramento (Criptografia Visual por '*')
  const mascararPlaca = (placa) => {
    if (!placa) return '';
    const limpa = placa.replace(/[^a-zA-Z0-9]/g, '');
    return limpa.charAt(0).toUpperCase() + '*'.repeat(limpa.length - 1);
  };

  const mascararNome = (nome) => {
    if (!nome) return '';
    const partes = nome.trim().split(' ');
    return partes
      .map(p => p.charAt(0).toUpperCase() + '*'.repeat(p.length - 1))
      .join(' ');
  };

  const mascararTelefone = (telefone) => {
    if (!telefone) return '';
    const limpo = telefone.replace(/\D/g, '');
    if (limpo.length < 2) return '*';
    return `(${limpo.substring(0, 2)}) *****-****`;
  };

  // Contadores corrigidos e sincronizados com todas as etapas do Lava-Jato
  const totalAguardando = lavagens.filter(l => 
    ['PENDENTE', 'AGUARDANDO', 'AGENDADO', 'FILA', 'NA FILA'].includes(String(l.status || 'PENDENTE').toUpperCase())
  ).length;

  const totalEmLavagem = lavagens.filter(l => 
    ['EM LAVAGEM', 'LAVANDO', 'EM ANDAMENTO', 'ASPIRAÇÃO', 'ASPIRANDO', 'INTERNO', 'SECAGEM', 'ACABAMENTO', 'POLIMENTO'].includes(String(l.status).toUpperCase())
  ).length;

  const totalPronto = lavagens.filter(l => 
    ['PRONTO', 'PAGO', 'CONCLUÍDO', 'CONCLUIDO'].includes(String(l.status).toUpperCase())
  ).length;

  const totalEntregues = lavagens.filter(l => 
    ['ENTREGUE', 'RETIRADO'].includes(String(l.status).toUpperCase())
  ).length;

  const obterClasseStatus = (status) => {
    const s = String(status).toUpperCase();
    if (s === 'PRONTO' || s === 'PAGO' || s === 'CONCLUÍDO' || s === 'CONCLUIDO') return 'status-pronto';
    if (s === 'ENTREGUE' || s === 'RETIRADO') return 'status-entregue';
    if (s === 'AGUARDANDO' || s === 'FILA' || s === 'AGENDADO' || s === 'NA FILA') return 'status-aguardando';
    if (s === 'EM LAVAGEM' || s === 'LAVANDO' || s === 'EM ANDAMENTO') return 'status-lavagem';
    if (s === 'ASPIRAÇÃO' || s === 'ASPIRANDO' || s === 'INTERNO') return 'status-aspiracao';
    if (s === 'SECAGEM' || s === 'ACABAMENTO' || s === 'POLIMENTO') return 'status-acabamento';
    if (s === 'CANCELADO' || s === 'RECUSADO') return 'status-cancelado';
    return 'status-padrao';
  };

  const lavagensFiltradas = lavagens.filter(l => {
    const sUpper = String(l.status || 'PENDENTE').toUpperCase();
    if (filtroStatusTab === 'ESPERA') return ['PENDENTE', 'AGUARDANDO', 'AGENDADO', 'FILA', 'NA FILA'].includes(sUpper);
    if (filtroStatusTab === 'PROCESSO') return ['EM LAVAGEM', 'LAVANDO', 'EM ANDAMENTO', 'ASPIRAÇÃO', 'ASPIRANDO', 'INTERNO', 'SECAGEM', 'ACABAMENTO', 'POLIMENTO'].includes(sUpper);
    if (filtroStatusTab === 'PRONTO') return ['PRONTO', 'PAGO', 'CONCLUÍDO', 'CONCLUIDO'].includes(sUpper);
    if (filtroStatusTab === 'ENTREGUES') return ['ENTREGUE', 'RETIRADO'].includes(sUpper);
    return true;
  });

  return (
    <div className="lavagens-container">
      <div style={{ paddingBottom: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ margin: 0, color: '#1e3a8a', fontWeight: 'bold', fontSize: '26px' }}>Painel de Status do Pátio</h2>
        {filtroStatusTab !== 'TODOS' && (
          <button type="button" onClick={() => setFiltroStatusTab('TODOS')}
            style={{ padding: '4px 10px', fontSize: '12px', border: '1px solid #cbd5e1', borderRadius: '4px', cursor: 'pointer', backgroundColor: '#f1f5f9', color: '#475569', fontWeight: '600' }}>
            ✕ Mostrar Todos
          </button>
        )}
      </div>

      {/* Grid de status operacional público */}
      <div className="status-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '15px' }}>
        <div className="card-status" onClick={() => setFiltroStatusTab('ESPERA')} style={{ cursor: 'pointer', transition: 'all 0.15s', borderBottom: filtroStatusTab === 'ESPERA' ? '4px solid #2563eb' : '1px solid transparent', backgroundColor: filtroStatusTab === 'ESPERA' ? '#eff6ff' : '#fff' }}>
          <span>Espera</span><strong>{totalAguardando}</strong>
        </div>
        <div className="card-status" onClick={() => setFiltroStatusTab('PROCESSO')} style={{ cursor: 'pointer', transition: 'all 0.15s', borderBottom: filtroStatusTab === 'PROCESSO' ? '4px solid #2563eb' : '1px solid transparent', backgroundColor: filtroStatusTab === 'PROCESSO' ? '#eff6ff' : '#fff' }}>
          <span>Processo</span><strong>{totalEmLavagem}</strong>
        </div>
        <div className="card-status" onClick={() => setFiltroStatusTab('PRONTO')} style={{ cursor: 'pointer', transition: 'all 0.15s', borderBottom: filtroStatusTab === 'PRONTO' ? '4px solid #2563eb' : '1px solid transparent', backgroundColor: filtroStatusTab === 'PRONTO' ? '#eff6ff' : '#fff' }}>
          <span>Pronto</span><strong>{totalPronto}</strong>
        </div>
        <div className="card-status" onClick={() => setFiltroStatusTab('ENTREGUES')} style={{ cursor: 'pointer', transition: 'all 0.15s', borderBottom: filtroStatusTab === 'ENTREGUES' ? '4px solid #10b981' : '1px solid transparent', backgroundColor: filtroStatusTab === 'ENTREGUES' ? '#ecfdf5' : '#fff' }}>
          <span style={{ color: '#047857' }}>Entregues</span><strong style={{ color: '#10b981' }}>{totalEntregues}</strong>
        </div>
      </div>



      {/*}

      <div className="menu-card-layout">
        <h3 style={{ margin: 0 }}>
          Acompanhe seu Veículo {filtroStatusTab !== 'TODOS' && <small style={{ color: '#2563eb', fontWeight: 'normal' }}> (Filtrado por: {filtroStatusTab})</small>}
        </h3>
        <div className="indicator-line line-green" style={{ marginTop: '10px' }}></div>

        <div className="fila-container" style={{ marginTop: '15px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {carregando ? (
            <p style={{ textAlign: 'center', padding: '20px', color: '#666' }}>Carregando dados do pátio...</p>
          ) : lavagensFiltradas.length === 0 ? (
            <p style={{ textAlign: 'center', padding: '20px', color: '#999' }}>Nenhum veículo nesta etapa operacional.</p>
          ) : (
            lavagensFiltradas.map(l => {
              return (
                <div key={l.id} className="item-fila" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
                  <div className="veiculo-info" style={{ flex: '1 1 250px' }}>
                    <strong style={{ fontSize: '18px', display: 'block' }}>{mascararPlaca(l.placa)} - {l.marca} {l.modelo}</strong>

                    <span style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#4b5563', marginTop: '4px' }}>
                      Dono: {mascararNome(l.cliente)} {l.telefone && `(${mascararTelefone(l.telefone)})`}
                    </span>

                    <span style={{ fontSize: '12px', color: '#6b7280', display: 'block', marginTop: '4px' }}>
                      Serviço solicitado: {l.servico}
                    </span>
                  </div>

                  {/* Crachá visual largo com padding estendido (+5px horizontal) 
                  <div className="operacoes-botoes-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span className={`status-badge ${obterClasseStatus(l.status)}`} style={{ padding: '8px 21px', fontSize: '14px', borderRadius: '6px', fontWeight: 'bold', minWidth: '130px', textAlign: 'center', textTransform: 'uppercase' }}>
                      {l.status || 'PENDENTE'}
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
*/}
      <div className="menu-card-layout">
        <h3 style={{ margin: 0 }}>
          Acompanhe seu Veículo {filtroStatusTab !== 'TODOS' && <small style={{ color: '#2563eb', fontWeight: 'normal' }}> (Filtrado por: {filtroStatusTab})</small>}
        </h3>
        <div className="indicator-line line-green" style={{ marginTop: '10px' }}></div>

        <div className="fila-container" style={{ marginTop: '15px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {carregando ? (
            <p style={{ textAlign: 'center', padding: '20px', color: '#666' }}>Carregando dados do pátio...</p>
          ) : lavagensFiltradas.length === 0 ? (
            <p style={{ textAlign: 'center', padding: '20px', color: '#999' }}>Nenhum veículo nesta etapa operacional.</p>
          ) : (
            lavagensFiltradas.map(l => {
              return (
                /* AJUSTADO: Agora injeta a classe de cor corretamente no card pai */
                <div key={l.id} className={`item-fila ${obterClasseStatus(l.status)}`} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
                  <div className="veiculo-info" style={{ flex: '1 1 250px' }}>
                    <strong style={{ fontSize: '18px', display: 'block' }}>{mascararPlaca(l.placa)} - {l.marca} {l.modelo}</strong>

                    <span style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#4b5563', marginTop: '4px' }}>
                      Dono: {mascararNome(l.cliente)} {l.telefone && `(${mascararTelefone(l.telefone)})`}
                    </span>

                    <span style={{ fontSize: '12px', color: '#6b7280', display: 'block', marginTop: '4px' }}>
                      Serviço solicitado: {l.servico}
                    </span>
                  </div>

                  {/* AJUSTADO: O crachá agora herda perfeitamente a cor definida no CSS */}
                  <div className="operacoes-botoes-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span className="status-badge" style={{ padding: '8px 21px', fontSize: '14px', borderRadius: '6px', fontWeight: 'bold', minWidth: '130px', textAlign: 'center', textTransform: 'uppercase' }}>
                      {l.status || 'PENDENTE'}
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
