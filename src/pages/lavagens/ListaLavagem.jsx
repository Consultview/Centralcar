import React, { useState, useEffect } from 'react';
import { supabase } from '../supabase/SupabaseClient';
import './agendahome.css'; // Reaproveita as classes CSS que você já tem prontas

export default function ListaLavagens() {
  const [lavagens, setLavagens] = useState([]);
  const [carregando, setCarregando] = useState(true);

  const buscarLavagens = async () => {
    try {
      const { data, error } = await supabase
        .from('lavagens')
        .select('*')
        .order('criado_em', { ascending: false });

      if (error) throw error;
      setLavagens(data || []);
    } catch (error) {
      console.error('Erro ao buscar do banco:', error);
    } finally {
      setCarregando(false);
    }
  };

  useEffect(() => {
    buscarLavagens();

    // AJUSTADO: Escuta agora QUALQUER alteração ('*'), trazendo atualizações de status e pagamento na hora
    const canal = supabase
      .channel('lavagens_realtime_lista')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'lavagens' }, () => {
        buscarLavagens(); 
      })
      .subscribe();

    return () => {
      supabase.removeChannel(canal);
    };
  }, []);

  const obterClasseStatus = (status) => {
    const s = String(status).toUpperCase();
    if (s === 'PRONTO' || s === 'ENTREGUE' || s === 'PAGO') return 'status-pronto';
    if (s === 'AGUARDANDO' || s === 'PENDENTE' || s === 'AGENDADO') return 'status-aguardando';
    return 'status-lavagem';
  };

  if (carregando) {
    return <div style={{ textAlign: 'center', padding: '40px', color: '#6b7280' }}>Carregando monitoramento...</div>;
  }
  return (
    <div className="agenda-container" style={{ maxWidth: '600px', margin: '0 auto' }}>
      <div className="agenda-card">
        <div className="agenda-titulo-card">Monitoramento Interno Operacional</div>

        <div className="agenda-lista-scroll" style={{ marginTop: '10px' }}>
          {lavagens.length === 0 ? (
            <p style={{ textAlign: 'center', color: '#9ca3af', padding: '20px' }}>Nenhuma lavagem em andamento.</p>
          ) : (
            lavagens.map((item) => {
              const statusAtual = item.status || 'AGENDADO';
              const esPago = String(item.observacoes).toUpperCase() === 'PAGO';

              return (
                <div key={item.id} className="agenda-item-agendado" style={{ borderLeft: '5px solid #2563eb' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <strong style={{ color: '#1f2937', fontSize: '15px' }}>
                      {item.placa} - {item.marca} {item.modelo}
                    </strong>
                    {/* NOVO: Badge visual com a cor certa do estágio do veículo no pátio */}
                    <span className={`status-badge ${obterClasseStatus(statusAtual)}`} style={{ fontSize: '11px', padding: '2px 8px', borderRadius: '12px', fontWeight: 'bold' }}>
                      {statusAtual.toUpperCase()}
                    </span>
                  </div>

                  <p style={{ margin: '4px 0', fontSize: '13px', color: '#4b5563' }}>
                    <strong>Dono:</strong> {item.cliente} {item.telefone && `(${item.telefone})`}
                  </p>
                  
                  <p style={{ margin: '4px 0', fontSize: '13px', color: '#6b7280' }}>
                    <strong>Serviço:</strong> {item.servico}
                  </p>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '6px', borderTop: '1px solid #f3f4f6', paddingTop: '6px' }}>
                    {/* NOVO: Tag indicativa para saber se a O.S. já foi faturada */}
                    <span style={{ fontSize: '11px', fontWeight: 'bold', color: esPago ? '#16a34a' : '#dc2626' }}>
                      {esPago ? '✓ PAGO' : '🚨 EM ABERTO'}
                    </span>
                    <strong style={{ color: '#16a34a', fontSize: '15px' }}>
                      R$ {Number(item.preco || 0).toFixed(2)}
                    </strong>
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
