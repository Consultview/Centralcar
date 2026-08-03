import React, { useEffect, useState } from 'react';
import { supabase } from '../supabase/SupabaseClient';
import './lavagemHome.css';

export default function LavagensHome() {
  const [lavagens, setLavagens] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [filtroStatusTab, setFiltroStatusTab] = useState('TODOS');

  const buscarLavagens = async () => {
    try {
      setCarregando(true);
      const { data, error } = await supabase.from('lavagens').select('*').order('criado_em', { ascending: false });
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
    const canal = supabase.channel('lavagens_mudancas_home')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'lavagens' }, () => { buscarLavagens(); })
      .subscribe();
    return () => { supabase.removeChannel(canal); };
  }, []);

  // Contadores operacionais mapeados para a nova estrutura do Lava-Jato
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

  const alterarStatus = async (id, nuevoStatus) => {
    try {
      const { error } = await supabase.from('lavagens').update({ status: nuevoStatus }).eq('id', id);
      if (error) throw error;
      setLavagens(prev => prev.map(l => l.id === id ? { ...l, status: nuevoStatus } : l));
    } catch (error) { alert(`Erro ao mudar status: ${error.message}`); }
  };

  const alternarPagamento = async (id, observacaoAtual) => {
    try {
      const novoFinanceiro = String(observacaoAtual).toUpperCase() === 'PAGO' ? 'EM ABERTO' : 'PAGO';
      const { error } = await supabase.from('lavagens').update({ observacoes: novoFinanceiro }).eq('id', id);
      if (error) throw error;
      setLavagens(prev => prev.map(l => l.id === id ? { ...l, observacoes: novoFinanceiro } : l));
    } catch (error) { alert(`Erro ao atualizar pagamento: ${error.message}`); }
  };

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

  const obterTempoDePatio = (dataCriacao) => {
    if (!dataCriacao) return '';
    const diffMs = new Date().getTime() - new Date(dataCriacao).getTime();
    const diffMinutos = Math.floor(diffMs / 60000);
    if (diffMinutos < 1) return 'Agora mesmo';
    if (diffMinutos < 60) return `${diffMinutos} min atrás`;
    return `${Math.floor(diffMinutos / 60)}h ${diffMinutos % 60}m atrás`;
  };

  const enviarAvisoWhatsApp = (nome, telefone, modelo) => {
    const limpo = String(telefone).replace(/\D/g, '');
    const msg = encodeURIComponent(`Olá, ${nome}! O seu veículo (${modelo}) já se encontra pronto e finalizado aqui na Central Car! Ficamos no aguardo da sua retirada.`);
    window.open(`https://wa.me{limpo}?text=${msg}`, '_blank');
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



    
{/* CABEÇALHO COM ALINHAMENTO CORRETO */}
      <div style={{ paddingBottom: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', flexWrap: 'wrap', gap: '12px' }}>
        
        {/* TÍTULO EM DUAS CORES (SEM LOGO) */}
        <h2 style={{ margin: 0, fontSize: '28px', fontWeight: '800', letterSpacing: '0.5px' }}>
          <span style={{ color: '#0f172a' }}></span>{' '}
          <span style={{ color: '#2563eb' }}>Gestão a vista</span>
        </h2>


        
        {filtroStatusTab !== 'TODOS' && (
          <button type="button" onClick={() => setFiltroStatusTab('TODOS')}
            style={{ padding: '4px 10px', fontSize: '12px', border: '1px solid #cbd5e1', borderRadius: '4px', cursor: 'pointer', backgroundColor: '#f1f5f9', color: '#475569', fontWeight: '600' }}>
            ✕ Mostrar Todos
          </button>
        )}
      </div>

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

      <div className="menu-card-layout">
        <h3 style={{ margin: 0 }}>
          Monitoramento Interno Operacional {filtroStatusTab !== 'TODOS' && <small style={{ color: '#2563eb', fontWeight: 'normal' }}> (Filtrado por: {filtroStatusTab})</small>}
        </h3>
        <div className="indicator-line line-green" style={{ marginTop: '10px' }}></div>

        <div className="fila-container" style={{ marginTop: '15px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {carregando ? (
            <p style={{ textAlign: 'center', padding: '20px', color: '#666' }}>Carregando dados do pátio...</p>
          ) : lavagensFiltradas.length === 0 ? (
            <p style={{ textAlign: 'center', padding: '20px', color: '#999' }}>Nenhum veículo nesta etapa operacional do pátio.</p>
          ) : (
            lavagensFiltradas.map(l => {
              const esPago = String(l.observacoes).toUpperCase() === 'PAGO';
              const statusAtual = String(l.status || 'PENDENTE').toUpperCase();
              return (
                <div key={l.id} className="item-fila">
                  <div className="veiculo-info">
                    <strong>{l.placa} - {l.marca} {l.modelo}</strong>

                    <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      Dono: {l.cliente} ({l.telefone})
                      <button type="button" title="Avisar via WhatsApp" onClick={() => enviarAvisoWhatsApp(l.cliente, l.telefone, l.modelo)}
                        style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '16px', padding: 0 }}>💬</button>
                    </span>

                    <div style={{ marginTop: '4px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <span style={{ color: '#4b5563' }}>{l.servico}</span>
                      <span style={{ fontSize: '20px', fontWeight: 'bold', color: '#0f172a' }}>
                        Valor: R$ {Number(l.preco || 0).toFixed(2)}
                      </span>
                    </div>

                    <div style={{ marginTop: '6px', display: 'flex', gap: '8px', alignItems: 'center' }}>
                      <span className={`status-badge ${obterClasseStatus(l.status)}`}>
                        {statusAtual}
                      </span>
                      <span style={{ fontSize: '14px', fontWeight: 'bold', color: esPago ? '#10b981' : '#ef4444' }}>
                        [{esPago ? 'PAGO' : 'EM ABERTO'}]
                      </span>
                    </div>

                    <small style={{ color: '#9ca3af', display: 'block', marginTop: '4px' }}>🕒 Entrada: {obterTempoDePatio(l.criado_em)}</small>
                  </div>

                  {/* ESTEIRA DE STATUS OPERACIONAL INTERATIVA E RESPONSIVA */}
                  <div className="painel-operacional-moderno" style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '12px', width: '100%' }}>
                    <div className="stepper-status-container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', background: '#f8fafc', padding: '10px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                      
                      {/* Passo 1: Aguardando/Fila */}
                      <button type="button" 
                        onClick={() => alterarStatus(l.id, 'Aguardando')}
                        style={{ flex: '1 1 100px', padding: '8px', border: 'none', borderRadius: '6px', fontSize: '12px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s',
                          backgroundColor: ['PENDENTE', 'AGUARDANDO', 'AGENDADO', 'FILA', 'NA FILA'].includes(statusAtual) ? '#2563eb' : '#cbd5e1',
                          color: ['PENDENTE', 'AGUARDANDO', 'AGENDADO', 'FILA', 'NA FILA'].includes(statusAtual) ? '#fff' : '#475569' }}>
                        ⏳ 1. Fila
                      </button>

                      {/* Passo 2: Em Lavagem */}
                      <button type="button" 
                        onClick={() => alterarStatus(l.id, 'Em Lavagem')}
                        style={{ flex: '1 1 100px', padding: '8px', border: 'none', borderRadius: '6px', fontSize: '12px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s',
                          backgroundColor: ['EM LAVAGEM', 'LAVANDO', 'EM ANDAMENTO'].includes(statusAtual) ? '#0284c7' : '#cbd5e1',
                          color: ['EM LAVAGEM', 'LAVANDO', 'EM ANDAMENTO'].includes(statusAtual) ? '#fff' : '#475569' }}>
                        💧 2. Lavando
                      </button>

                      {/* Passo 3: Aspiração */}
                      <button type="button" 
                        onClick={() => alterarStatus(l.id, 'Aspiração')}
                        style={{ flex: '1 1 100px', padding: '8px', border: 'none', borderRadius: '6px', fontSize: '12px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s',
                          backgroundColor: ['ASPIRAÇÃO', 'ASPIRANDO', 'INTERNO'].includes(statusAtual) ? '#7c3aed' : '#cbd5e1',
                          color: ['ASPIRAÇÃO', 'ASPIRANDO', 'INTERNO'].includes(statusAtual) ? '#fff' : '#475569' }}>
                        🧹 3. Aspirando
                      </button>

                      {/* Passo 4: Acabamento */}
                      <button type="button" 
                        onClick={() => alterarStatus(l.id, 'Acabamento')}
                        style={{ flex: '1 1 100px', padding: '8px', border: 'none', borderRadius: '6px', fontSize: '12px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s',
                          backgroundColor: ['SECAGEM', 'ACABAMENTO', 'POLIMENTO'].includes(statusAtual) ? '#db2777' : '#cbd5e1',
                          color: ['SECAGEM', 'ACABAMENTO', 'POLIMENTO'].includes(statusAtual) ? '#fff' : '#475569' }}>
                        ✨ 4. Detalhes
                      </button>

                      {/* Passo 5: Pronto */}
                      <button type="button" 
                        onClick={() => alterarStatus(l.id, 'PRONTO')}
                        style={{ flex: '1 1 100px', padding: '8px', border: 'none', borderRadius: '6px', fontSize: '12px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s',
                          backgroundColor: ['PRONTO', 'PAGO', 'CONCLUÍDO', 'CONCLUIDO'].includes(statusAtual) ? '#16a34a' : '#cbd5e1',
                          color: ['PRONTO', 'PAGO', 'CONCLUÍDO', 'CONCLUIDO'].includes(statusAtual) ? '#fff' : '#475569' }}>
                        ✓ 5. Pronto
                      </button>

                      {/* Passo 6: Entregue */}
                      <button type="button" 
                        onClick={() => alterarStatus(l.id, 'ENTREGUE')}
                        style={{ flex: '1 1 100px', padding: '8px', border: 'none', borderRadius: '6px', fontSize: '12px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s',
                          backgroundColor: ['ENTREGUE', 'RETIRADO'].includes(statusAtual) ? '#059669' : '#cbd5e1',
                          color: ['ENTREGUE', 'RETIRADO'].includes(statusAtual) ? '#fff' : '#475569' }}>
                        🔑 6. Entregue
                      </button>
                    </div>

                    {/* AÇÃO FINANCEIRA INDEPENDENTE */}
                    <div style={{ display: 'flex', gap: '8px', width: '100%' }}>
                      <button type="button" onClick={() => alternarPagamento(l.id, l.observacoes)} 
                        style={{ width: '100%', padding: '10px', border: 'none', borderRadius: '6px', fontSize: '14px', fontWeight: 'bold', cursor: 'pointer', transition: 'all 0.2s',
                          backgroundColor: esPago ? '#fee2e2' : '#dcfce7', 
                          color: esPago ? '#dc2626' : '#15803d',
                          border: esPago ? '1px solid #fca5a5' : '1px solid #86efac' }}>
                        {esPago ? '⚠️ Extornar / Mudar p/ Aberto' : '💲 Confirmar Pagamento Recebido'}
                      </button>
                    </div>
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
