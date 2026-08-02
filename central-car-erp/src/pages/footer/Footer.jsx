import "./footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-grid">
          {/* Sobre */}
          <div className="footer-col">
            <h2 className="footer-logo">CENTRAL<span>CAR</span> ERP</h2>
            <p className="footer-desc">
              Gestão inteligente e especializada para estética automotiva.
            </p>
          </div>

          {/* Contato */}
          <div className="footer-col">
            <h4>Contato</h4>
            <p>Telefone: (34) 9 9772-3396</p>  
            <p>Uberaba - MG</p>
          </div>
        </div>

        {/* Rodapé Final */}
        <div className="footer-bottom">
          <div className="footer-legal">
            <span>© 2026 CENTRAL CAR ERP. Todos os Direitos Reservados.</span>
          </div>

          <div className="footer-credits" style={{ fontSize: '12px', marginTop: '10px' }}>
            <span>Desenvolvido por </span>
            <a
              href="https://detoxitsolutions.onrender.com"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: '#2563eb',
                textDecoration: 'none',
                fontWeight: '700'
              }}
            >
              DETOX IT SOLUTIONS
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
