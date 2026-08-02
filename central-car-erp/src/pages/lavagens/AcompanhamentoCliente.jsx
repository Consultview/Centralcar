import React from 'react';

export default function AcompanhamentoCliente({ lavagens, obterClasseStatus }) {
  // Pega o primeiro veículo da lista para exibição direta (ou mude para a lógica de veículo logado)
  const veiculoAtivo = lavagens && lavagens.length > 0 ? lavagens[0] : null;

  // Verifica se está pago lendo a coluna 'observacoes' padronizada no seu ERP
  const estaPago = veiculoAtivo && String(veiculoAtivo.observacoes).toUpperCase() === 'PAGO';
  const statusAtual = veiculoAtivo?.status || 'AGENDADO';

  return (
    <div className="menu-card-layout">
      <h3>Área de Acompanhamento do Veículo</h3>
      <div className="indicator-line" style={{ backgroundColor: '#8b5cf6' }}></div>

      {!veiculoAtivo ? (
        <p style={{ color: '#6b7280', fontSize: '14px', marginTop: '10px' }}>
          Nenhum veículo em andamento no momento.
        </p>
      ) : (
        <div className="cliente-status-painel" style={{ marginTop: '10px' }}>
          <h4>Seu Veículo: <strong>{veiculoAtivo.marca} {veiculoAtivo.modelo}</strong></h4>
          
          <div style={{ margin: '10px 0' }}>
            Status Atual: <span className={`status-badge ${obterClasseStatus(statusAtual)}`}>
              {statusAtual}
            </span>
          </div>
          
          <p style={{ fontSize: '13px', color: '#6b7280' }}>Serviço contratado: {veiculoAtivo.servico}</p>
          
          <div className="cliente-pagamento-caixa">
            <span>
              Total: <strong>R$ {Number(veiculoAtivo.preco || 0).toFixed(2)}</strong>
            </span>
            
            {estaPago ? (
              <span className="pago-tag">✓ Pago com Sucesso</span>
            ) : (
              <button
                className="btn-pagar-pix"
                type="button"
                onClick={() => alert(`Chave Copiada! Realize o pagamento de R$ ${Number(veiculoAtivo.preco || 0).toFixed(2)} no app do seu Banco.`)}
              >
                📱 Pagar via PIX
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
