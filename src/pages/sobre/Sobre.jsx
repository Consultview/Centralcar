import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Sobre() {
  const navigate = useNavigate();

  const servicos = [
    {
      titulo: "💧 1. Lavagem Simples",
      descricao: "Limpeza externa com shampoo neutro, secagem com microfibra, limpeza das caixas de roda e pretinho nos pneus."
    },
    {
      titulo: "✨ 2. Lavagem Completa / Detalhada",
      descricao: "Lavagem externa minuciosa, aspiração interna profunda, limpeza de painéis, portas, vidros e porta-malas."
    },
    {
      titulo: "🧼 3. Lavagem Técnica de Motor",
      descricao: "Remoção de graxas e óleos pesados do motor com produtos biodegradáveis e aplicação de verniz protetor."
    },
    {
      titulo: "🛠️ 4. Desmontagem Completa de Carpete",
      descricao: "Remoção total dos bancos e do carpete original do assoalho para lavagem pesada e tratamento da lataria interna."
    },
    {
      titulo: "🧽 5. Substituição e Secagem de Feltros",
      descricao: "Retirada de feltros molhados ou danificados por infiltrações, com secagem técnica e instalação de novos isolantes."
    },
    {
      titulo: "🚗 6. Desmontagem e Lavagem de Forro de Teto",
      descricao: "Remoção cuidadosa do forro de teto para eliminação de manchas de mofo, sujeiras impregnadas e odores."
    },
    {
      titulo: "🧹 7. Higienização Avançada Interna",
      descricao: "Extração de sujeiras profundas e bactérias de estofados, ou limpeza com hidratação profunda em bancos de couro."
    },
    {
      titulo: "💡 8. Restauração e Polimento de Faróis",
      descricao: "Lixamento técnico para remover o amarelado e fosco dos faróis, finalizado com aplicação de verniz protetor UV."
    },
    {
      titulo: "💎 9. Polimento Comercial",
      descricao: "Processo ágil focado na devolução rápida do brilho e eliminação de pequenas manchas superficiais na pintura."
    },
    {
      titulo: "🏎️ 10. Polimento Técnico (Correção de Pintura)",
      descricao: "Eliminação profunda de riscos, arranhões superficiais e hologramas, corrigindo imperfeições do verniz."
    },
    {
      titulo: "🛡️ 11. Vitrificação de Pintura (9H)",
      descricao: "Proteção cerâmica de alta resistência que cria uma camada de super brilho e repelência a líquidos e sujeiras."
    },
    {
      titulo: "🌪️ 12. Oxisanitização Interna (Ozônio)",
      descricao: "Uso de gerador de ozônio para eliminar vírus, bactérias e mau cheiro (como cigarro) impregnados no veículo."
    },
    {
      titulo: "☀️ 13. Remoção de Chuva Ácida e Cristalização",
      descricao: "Eliminação de manchas d'água incrustadas nos vidros e aplicação de película repelente para dias chuvosos."
    },
    {
      titulo: "🛞 14. Higienização Detalhada de Rodas",
      descricao: "Remoção de fuligem de freio queimada e contaminações severas, com aplicação de selante de proteção térmica."
    },
    {
      titulo: "🍂 15. Lavagem de Chassi de Alta Pressão",
      descricao: "Limpeza completa da parte inferior do carro para remover crostas de terra, barro, sal ou resíduos corrosivos."
    },
    {
      titulo: "🎨 16. Revitalização de Plásticos e Borrachas",
      descricao: "Tratamento químico para plásticos e para-choques externos ressecados, devolvendo o aspecto original de novo."
    },
    {
      titulo: "🛵 17. Estética Completa para Motocicletas",
      descricao: "Lavagem técnica minuciosa de motos, com desengraxamento de corrente, polimento de cromados e proteção de motor."
    },
    {
      titulo: "🧴 18. Descontaminação de Pintura (Claybar)",
      descricao: "Remoção de névoas de tinta e poluição industrial que deixam a lataria áspera, preparando a peça para ceras."
    },
    {
      titulo: "📦 19. Higienização de Porta-Malas e Estepe",
      descricao: "Limpeza pesada do compartimento traseiro, lavagem do pneu reserva e remoção de resíduos acumulados."
    },
    {
      titulo: "⚡ 20. Impermeabilização de Tecidos",
      descricao: "Aplicação de produto protetor nos bancos de tecido para evitar que líquidos derramados infiltrem ou criem manchas."
    }
  ];

  const handleContatoWhats = () => {
    const telefone = "5534999999999"; // Substitua pelo número real do seu lava-jato
    const msg = encodeURIComponent("Olá! Gostaria de tirar dúvidas ou agendar um dos 20 serviços de estética automotiva da Central Car.");
    window.open(`https://wa.me{telefone}?text=${msg}`, '_blank');
  };

  return (
    <main style={{ fontFamily: 'Segoe UI, Roboto, sans-serif', backgroundColor: '#f8fafc', minHeight: '100vh', padding: '24px', boxSizing: 'border-box' }}>
      
      {/* CABEÇALHO DA MARCA */}
      <header style={{ textAlign: 'center', marginBottom: '40px', paddingBottom: '20px', borderBottom: '1px solid #e2e8f0' }}>
        <h1 style={{ margin: 0, fontSize: '36px', fontWeight: '800', letterSpacing: '0.5px' }}>
          <span style={{ color: '#0f172a' }}>CENTRAL-CAR</span>{' '}
          <span style={{ color: '#2563eb' }}>AUTO SPA</span>
        </h1>
        <p style={{ margin: '10px 0 0 0', color: '#64748b', fontSize: '16px', fontWeight: '500', maxWidth: '750px', marginLeft: 'auto', marginRight: 'auto', lineHeight: '1.6' }}>
          Estrutura completa para desmontagem, higienização profunda e estética avançada. Conheça nossas 20 soluções profissionais projetadas para cuidar do seu veículo em cada detalhe.
        </p>
      </header>

      {/* GRADE COM OS 20 SERVIÇOS */}
      <section style={{ marginBottom: '48px' }}>
        <h2 style={{ fontSize: '22px', color: '#1e3a8a', fontWeight: '700', marginBottom: '24px', borderLeft: '4px solid #2563eb', paddingLeft: '12px' }}>
          Nosso Catálogo Completo de Serviços
        </h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
          {servicos.map((s, index) => (
            <div key={index} style={{ backgroundColor: 'white', padding: '24px', borderRadius: '12px', boxShadow: '0 2px 4px rgba(0,0,0,0.02)', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <h3 style={{ margin: 0, fontSize: '17px', color: '#0f172a', fontWeight: '700' }}>{s.titulo}</h3>
              <p style={{ margin: 0, fontSize: '14px', color: '#64748b', lineHeight: '1.6' }}>{s.descricao}</p>
            </div>
          ))}
        </div>
      </section>

      {/* INFORMAÇÕES DE CONTATO */}
      <section style={{ backgroundColor: 'white', padding: '32px', borderRadius: '16px', boxShadow: '0 4px 12px rgba(0,0,0,0.04)', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <h2 style={{ margin: 0, fontSize: '22px', color: '#1e293b', fontWeight: '700', borderLeft: '4px solid #10b981', paddingLeft: '12px' }}>
          Atendimento e Agendamentos
        </h2>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '15px', color: '#475569', lineHeight: '1.6' }}>
          <p style={{ margin: 0 }}>📍 <strong>Endereço Central Car:</strong> Av. Principal da Cidade, 1500 - Centro / Uberaba - MG</p>
          <p style={{ margin: 0 }}>🕒 <strong>Horário de Funcionamento:</strong> Segunda a Sexta: 08:00h às 18:00h | Sábado: 08:00h às 14:00h</p>
          <p style={{ margin: 0 }}>📞 <strong>Telefone Fixo:</strong> (34) 3333-0000</p>
        </div>

        {/* BOTÕES DE AÇÃO */}
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', width: '100%', marginTop: '8px' }}>
          <button 
            type="button" 
            onClick={handleContatoWhats}
            style={{ flex: '1 1 200px', padding: '14px', fontSize: '15px', fontWeight: '700', borderRadius: '8px', cursor: 'pointer', border: 'none', backgroundColor: '#2563eb', color: 'white' }}
          >
            💬 Fale com Nossos Especialistas
          </button>
          
          <button 
            type="button" 
            onClick={() => navigate(-1)}
            style={{ flex: '1 1 200px', padding: '14px', fontSize: '15px', fontWeight: '700', borderRadius: '8px', cursor: 'pointer', backgroundColor: '#f1f5f9', color: '#475569', border: '1px solid #cbd5e1' }}
          >
            ⬅️ Voltar ao Painel
          </button>
        </div>
      </section>

    </main>
  );
}
