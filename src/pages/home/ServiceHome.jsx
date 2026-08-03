import { Link } from "react-router-dom";
import logoBlack from "../../assets/LogoBlack.jpg"; // Importação da logo preta de assets
import "./servicehome.css";

export default function Home() {

  const modulos = [
    { nome: "Lavagens", rota: "/lavagens", cor: "#2563eb" },
    { nome: "Clientes", rota: "/clientes", cor: "#10b981" },
    { nome: "Veículos", rota: "/veiculos", cor: "#f59e0b" },
    { nome: "Lavadores", rota: "/lavadores", cor: "#8b5cf6" },
    { nome: "Agendamentos", rota: "/agendahome", cor: "#ef4444" },
    { nome: "Financeiro", rota: "/financeiro", cor: "#059669" },
    { nome: "Produtos", rota: "/produtos", cor: "#0891b2" },
    { nome: "Relatórios", rota: "/relatorios", cor: "#dc2626" },
    { nome: "Configurações", rota: "/configuracoes", cor: "#64748b" },
    { nome: "Ajuda", rota: "/ajuda", cor: "#f97316" }
  ];

  return (
    <main className="home-container">

      <header className="home-header" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', marginBottom: '20px' }}>
        {/* LOGO BLACK INSERIDA ACIMA DO TÍTULO */}
        <img 
          src={logoBlack} 
          alt="Central Car Logo" 
          style={{ width: '130px', height: 'auto', marginBottom: '12px', borderRadius: '8px' }} 
        />

        {/* TÍTULO MELHORADO COM DUAS CORES (PRETO E AZUL) */}
        <h2 style={{ margin: 0, fontSize: '28px', fontWeight: '800', letterSpacing: '0.5px' }}>
          <span style={{ color: '#0f172a' }}>CENTRAL-CAR</span>{' '}
          <span style={{ color: '#2563eb' }}>ERP</span>
        </h2>

        <span style={{ marginTop: '4px', fontSize: '15px', color: '#64748b', fontWeight: '500' }}>Painel Principal</span>
      </header>

      <div className="home-grid">

        {modulos.map((item, index) => (

          <Link
            key={index}
            to={item.rota}
            className="home-card"
          >

            <span className="home-card-title">
              {item.nome}
            </span>

            <div
              className="home-card-line"
              style={{ background: item.cor }}
            />

          </Link>

        ))}

      </div>

    </main>
  );

}
