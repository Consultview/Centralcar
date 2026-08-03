import React, { useState, useEffect } from 'react';
import { supabase } from '../supabase/SupabaseClient';
import './agendahome.css';

const VEICULOS = {
  Chevrolet: ['Onix', 'Onix Plus', 'Cruze', 'Tracker', 'S10', 'Spin'],
  Fiat: ['Uno', 'Mobi', 'Argo', 'Cronos', 'Pulse', 'Fastback', 'Toro', 'Strada'],
  Ford: ['Ka', 'Fiesta', 'Focus', 'EcoSport', 'Ranger'],
  Honda: ['Fit', 'City', 'Civic', 'HR-V'],
  Hyundai: ['HB20', 'HB20S', 'Creta', 'Tucson'],
  Toyota: ['Yaris', 'Corolla', 'Corolla Cross', 'Hilux', 'SW4'],
  Volkswagen: ['Gol', 'Fox', 'Polo', 'Virtus', 'Nivus', 'T-Cross', 'Taos', 'Jetta', 'Saveiro', 'Amarok'],
  Jeep: ['Renegade', 'Compass', 'Commander'],
  Renault: ['Kwid', 'Sandero', 'Logan', 'Duster', 'Oroch'],
  Nissan: ['March', 'Versa', 'Sentra', 'Kicks', 'Frontier'],
  BYD: ['Dolphin', 'Dolphin Mini', 'Seal', 'Song Plus'],
  GWM: ['Orao 3', 'Haval H6'],
  BMW: ['Série 3', 'X1', 'X3', 'X5'],
  MercedesBenz: ['Classe C', 'GLA', 'GLC'],
  Audi: ['A3', 'A4', 'Q3', 'Q5'],
  Outro: ['Outro']
};

const SERVICOS = [
  { id: 'ducha', nome: 'Ducha (Externa + Pretinho)', preco: 30, categoria: 'Lavagem' },
  { id: 'completa', nome: 'Lavagem Completa', preco: 80, categoria: 'Lavagem' },
  { id: 'tecnica_motor', nome: 'Lavagem Técnica de Motor', preco: 50, categoria: 'Lavagem' },
  { id: 'chassi', nome: 'Lavagem de Chassi / Sobrado', preco: 50, categoria: 'Lavagem' },
  { id: 'detalhada', nome: 'Higienização Interna Detalhada', preco: 150, categoria: 'Estética' },
  { id: 'hidratacao_banco', nome: 'Limpeza e Hidratação de Bancos', preco: 40, categoria: 'Estética' },
  { id: 'revitalizacao_plastico', nome: 'Revitalização de Plásticos', preco: 30, categoria: 'Estética' },
  { id: 'descontaminacao', nome: 'Descontaminação de Pintura', preco: 100, categoria: 'Polimento' },
  { id: 'polimento_comercial', nome: 'Polimento Comercial', preco: 250, categoria: 'Polimento' },
  { id: 'polimento_tecnico', nome: 'Polimento Técnico', preco: 450, categoria: 'Polimento' },
  { id: 'cristalizacao', nome: 'Cristalização de Pintura', preco: 300, categoria: 'Polimento' },
  { id: 'vitrificacao', nome: 'Vitrificação de Pintura', preco: 900, categoria: 'Polimento' },
  { id: 'cristalizacao_vidros', nome: 'Cristalização de Para-brisa', preco: 40, categoria: 'Adicional' },
  { id: 'revitalizacao_farol', nome: 'Polimento de Faróis (Par)', preco: 100, categoria: 'Adicional' },
  { id: 'remocao_chuva_acida', nome: 'Remoção de Chuva Ácida', preco: 120, categoria: 'Adicional' }
];

export default function AgendaHome() {
  const [agendamentos, setAgendamentos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [horaSel, setHoraSel] = useState('');
  const [servicosIds, setServicosIds] = useState([]); 
  const [isModalAberto, setIsModalAberto] = useState(false);
  const [precoManual, setPrecoManual] = useState('');
  const [form, setForm] = useState({ placa: '', cliente: '', telefone: '', cpf: '', marca: '', modelo: '', mOutro: '', modOutro: '' });

  const [dataSel, setDataSel] = useState(() => {
    const d = new Date();
    return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().split('T')[0];
  });

  const listaHorarios = Array.from({ length: 23 }, (_, i) => `${String(7 + Math.floor(i / 2)).padStart(2, '0')}:${String((i % 2) * 30).padStart(2, '0')}`);
  const carregarAgenda = async () => {
    try {
      setCarregando(true);
      const { data } = await supabase.from('lavagens').select('*').eq('status', 'AGENDADO').order('entrada_em', { ascending: true });
      setAgendamentos(data || []);
    } catch (err) { console.error(err); } finally { setCarregando(false); }
  };

  useEffect(() => { carregarAgenda(); }, []);

  const ocupados = agendamentos.filter(a => a.entrada_em?.substring(0, 10) === dataSel).map(a => a.entrada_em.substring(11, 16));

  const handleInput = (e) => {
    const { name, value } = e.target;
    let v = value;
    if (name === 'placa') {
      v = v.toUpperCase().replace(/[^A-Z0-9]/g, '').substring(0, 7);
      if (v.length > 3 && isNaN(v)) v = `${v.substring(0, 3)}-${v.substring(3)}`;
    } else if (name === 'telefone' || name === 'cpf') {
      v = v.replace(/\D/g, '').substring(0, 11);
      if (name === 'telefone' && v.length > 2) v = `(${v.substring(0,2)}) ${v.substring(2,7)}${v.length > 7 ? '-' + v.substring(7) : ''}`;
      if (name === 'cpf' && v.length > 3) v = `${v.substring(0,3)}.${v.substring(3,6)}${v.length > 6 ? '.' + v.substring(6,9) : ''}${v.length > 9 ? '-' + v.substring(9) : ''}`;
    }
    setForm(p => ({ ...p, [name]: v, ...(name === 'marca' ? { modelo: '', mOutro: '', modOutro: '' } : {}) }));
  };

  const handleToggleServico = (id) => {
    setServicosIds(prev => {
      const novosIds = prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id];
      const sugerido = SERVICOS.filter(x => novosIds.includes(x.id)).reduce((acc, curr) => acc + curr.preco, 0);
      setPrecoManual(sugerido > 0 ? String(sugerido) : '');
      return novosIds;
    });
  };

  const fecharModal = () => {
    setIsModalAberto(false); setHoraSel(''); setServicosIds([]); setPrecoManual('');
  };

  const agendar = async (e) => {
    e.preventDefault();
    if (servicosIds.length === 0) return alert('Selecione ao menos um serviço!');
    if (!precoManual || Number(precoManual) < 0) return alert('Insira um preço válido!');
    if (!window.confirm('Deseja confirmar este agendamento?')) return;

    try {
      const nomeAgrupado = SERVICOS.filter(x => servicosIds.includes(x.id)).map(x => x.nome).join(' + ');
      const { error } = await supabase.from('lavagens').insert([{
        placa: form.placa, cliente: form.cliente, telefone: form.telefone, cpf: form.cpf,
        marca: form.marca === 'Outro' ? form.mOutro : form.marca,
        modelo: form.marca === 'Outro' ? form.modOutro : form.modelo,
        servico: nomeAgrupado, servico_id: servicosIds.join(','), preco: Number(precoManual),
        status: 'AGENDADO', entrada_em: `${dataSel}T${horaSel}:00.000Z`, observacoes: 'EM ABERTO', criado_em: new Date().toISOString()
      }]);

      if (error) throw error;
      alert('Reservado com Sucesso!');
      setForm({ placa: '', cliente: '', telefone: '', cpf: '', marca: '', modelo: '', mOutro: '', modOutro: '' }); 
      fecharModal(); carregarAgenda();
    } catch (err) { alert(`Erro: ${err.message}`); }
  };

  const deletarAgendamento = async (id) => {
    if (window.confirm('Tem certeza que deseja cancelar este agendamento?')) {
      try {
        await supabase.from('lavagens').delete().eq('id', id);
        alert('Cancelado!'); carregarAgenda();
      } catch (err) { alert(err.message); }
    }
  };
  return (
    <div className="agenda-container">
      <h2 className="agenda-titulo-principal">Agenda Central Car</h2>

      <div className="agenda-grid-principal">
        {/* QUADRO DE HORÁRIOS */}
        <div className="agenda-card">
          <div className="agenda-titulo-card">Quadro de Horários</div>
          <label className="agenda-label">Selecione o Dia para Ver Disponibilidade:</label>
          <input className="agenda-input" type="date" required value={dataSel} onChange={e => { setDataSel(e.target.value); setHoraSel(''); }} />
          
          <div className="agenda-grid-horarios">
            {listaHorarios.map(h => {
              const jaOcupado = ocupados.includes(h);
              const [ano, mes, dia] = dataSel.split('-');
              const [hora, minuto] = h.split(':');
              const jaPassou = new Date(ano, mes - 1, dia, hora, minuto).getTime() < new Date().getTime();
              const travado = jaOcupado || jaPassou;

              return (
                <button key={h} type="button" disabled={travado} onClick={() => { setHoraSel(h); setIsModalAberto(true); }}
                  className="agenda-btn-horario"
                  style={{ 
                    cursor: travado ? 'not-allowed' : 'pointer', border: '1px solid #d1d5db', 
                    backgroundColor: jaOcupado ? '#fee2e2' : jaPassou ? '#f3f4f6' : '#fff', color: jaOcupado ? '#991b1b' : jaPassou ? '#9ca3af' : '#374151'
                  }}>
                  {h}
                  {jaOcupado && <div style={{ fontSize: '9px', fontWeight: 'normal' }}>Ocupado</div>}
                  {jaPassou && !jaOcupado && <div style={{ fontSize: '9px', fontWeight: 'normal', color: '#ef4444' }}>Passado</div>}
                </button>
              );
            })}
          </div>
        </div>

        {/* LISTA DE AGENDADOS */}
        <div className="agenda-card">
          <div className="agenda-titulo-card">Clientes Agendados</div>
          {carregando ? (
            <div style={{ textAlign: 'center', color: '#6b7280', padding: '20px' }}>Carregando compromissos...</div>
          ) : agendamentos.length === 0 ? (
            <div style={{ textAlign: 'center', color: '#6b7280', padding: '20px' }}>Nenhum agendamento ativo encontrado.</div>
          ) : (
            <div className="agenda-lista-scroll">
              {agendamentos.map(a => (
                <div key={a.id} className="agenda-item-agendado">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <strong style={{ color: '#1e3a8a', fontSize: '15px' }}>{a.cliente}</strong>
                    <span className="agenda-badge">{a.entrada_em?.substring(8, 10)}/{a.entrada_em?.substring(5, 7)} às {a.entrada_em?.substring(11, 16)}</span>
                  </div>
                  <div style={{ fontSize: '13px', color: '#4b5563', marginTop: '2px' }}>
                    <strong>Carro:</strong> {a.marca} {a.modelo} ({a.placa}) <br />
                    <strong>Serviço:</strong> {a.servico}
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '4px' }}>
                    <button type="button" onClick={() => deletarAgendamento(a.id)} className="agenda-btn-cancelar">Cancelar</button>
                    <span style={{ color: '#16a34a', fontWeight: 'bold', fontSize: '14px' }}>R$ {a.preco}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* POP-UP MODAL ENXUTO */}
      {isModalAberto && (
        <div className="agenda-modal-overlay" onClick={fecharModal}>
          <form onSubmit={agendar} className="agenda-modal-content" style={{ maxWidth: '580px' }} onClick={e => e.stopPropagation()}>
            <button type="button" className="agenda-modal-fechar" onClick={fecharModal}>&times;</button>
            <h3 style={{ margin: 0, color: '#1f2937', fontSize: '18px', borderBottom: '1px solid #e5e7eb', paddingBottom: '10px' }}>
              Agendar para Horário: <span style={{ color: '#2563eb' }}>{horaSel}</span>
            </h3>

            <label className="agenda-label" style={{ fontWeight: '600', color: '#1e3a8a' }}>1. Dados do Cliente</label>
            <input className="agenda-input" type="text" name="cliente" placeholder="Nome Completo do Cliente" required value={form.cliente} onChange={handleInput} />
            <div style={{ display: 'flex', gap: '10px' }}>
              <input className="agenda-input" type="text" name="telefone" placeholder="Telefone" required value={form.telefone} onChange={handleInput} />
              <input className="agenda-input" type="text" name="cpf" placeholder="CPF (Opcional)" value={form.cpf} onChange={handleInput} />
            </div>

            <label className="agenda-label" style={{ fontWeight: '600', color: '#1e3a8a' }}>2. Dados do Veículo</label>
            <input className="agenda-input" type="text" name="placa" placeholder="Placa (Ex: ABC-1234)" required value={form.placa} onChange={handleInput} />
            <div style={{ display: 'flex', gap: '10px' }}>
              <select className="agenda-input" name="marca" required value={form.marca} onChange={handleInput}>
                <option value="">Selecione a Marca</option>
                {Object.keys(VEICULOS).map(m => <option key={m} value={m}>{m}</option>)}
              </select>
              {form.marca && form.marca !== 'Outro' && (
                <select className="agenda-input" name="modelo" required value={form.modelo} onChange={handleInput}>
                  <option value="">Selecione o Modelo</option>
                  {VEICULOS[form.marca].map(mod => <option key={mod} value={mod}>{mod}</option>)}
                </select>
              )}
            </div>

            {form.marca === 'Outro' && (
              <div style={{ display: 'flex', gap: '10px' }}>
                <input className="agenda-input" type="text" name="mOutro" placeholder="Marca" required value={form.mOutro} onChange={handleInput} />
                <input className="agenda-input" type="text" name="modOutro" placeholder="Modelo" required value={form.modOutro} onChange={handleInput} />
              </div>
            )}

            <label className="agenda-label" style={{ fontWeight: '600', color: '#1e3a8a' }}>3. Seleção de Serviços (Tabela de Sugestão)</label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '8px', maxHeight: '280px', overflowY: 'auto', padding: '4px', border: '1px solid #cbd5e1', borderRadius: '10px', backgroundColor: '#f8fafc' }}>
              {SERVICOS.map(s => {
                const ativo = servicosIds.includes(s.id);
                return (
                  <div key={s.id} onClick={() => handleToggleServico(s.id)}
                    style={{
                      padding: '10px', borderRadius: '8px', border: ativo ? '2px solid #2563eb' : '1px solid #e2e8f0',
                      backgroundColor: ativo ? '#eff6ff' : 'white', cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: '4px'
                    }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', width: '100%' }}>
                      <span style={{ fontWeight: '500', fontSize: '12px', color: ativo ? '#1e3a8a' : '#1f2937' }}>{s.nome}</span>
                      <input type="checkbox" checked={ativo} readOnly style={{ transform: 'scale(1.1)' }} />
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '4px' }}>
                      <span style={{ fontSize: '10px', backgroundColor: '#f3f4f6', color: '#6b7280', padding: '2px 6px', borderRadius: '4px' }}>{s.categoria}</span>
                      <strong style={{ fontSize: '13px' }}>R$ {s.preco}</strong>
                    </div>
                  </div>
                );
              })}
            </div>

            <div style={{ padding: '12px 16px', backgroundColor: '#f1f5f9', borderRadius: '8px', border: '1px solid #cbd5e1', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '15px' }}>
              <span style={{ fontSize: '14px', color: '#475569', fontWeight: '500' }}>Preço Combinado (R$):</span>
              <input className="agenda-input" type="number" placeholder="0.00" required value={precoManual} onChange={e => setPrecoManual(e.target.value)} style={{ width: '120px', textAlign: 'right', fontWeight: 'bold', fontSize: '16px', color: '#16a34a', borderColor: '#16a34a' }} />
            </div>

            <button type="submit" className="agenda-btn-confirmar">Confirmar Agendamento ({horaSel})</button>
          </form>
        </div>
      )}
    </div>
  );
}
