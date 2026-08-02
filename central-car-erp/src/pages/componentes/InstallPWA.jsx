import React, { useState, useEffect } from 'react';

// 🔥 Variável global para guardar o evento e não perdê-lo na troca de telas (login -> app)
let planoFundoPrompt = null;

export default function InstallPWA() {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    // Se o evento já foi capturado anteriormente, mostra o banner direto
    if (planoFundoPrompt) {
      setShowBanner(true);
    }

    const handleBeforeInstall = (e) => {
      e.preventDefault();
      planoFundoPrompt = e; // Salva na variável global
      setShowBanner(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);

    window.addEventListener('appinstalled', () => {
      setShowBanner(false);
      planoFundoPrompt = null;
    });

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
    };
  }, []);

  const handleInstall = async () => {
    if (!planoFundoPrompt) return;

    planoFundoPrompt.prompt();
    const { outcome } = await planoFundoPrompt.userChoice;

    if (outcome === 'accepted') {
      planoFundoPrompt = null;
      setShowBanner(false);
    }
  };

  // Se não houver o evento salvo ou o banner foi fechado, não renderiza nada
  if (!showBanner || !planoFundoPrompt) return null;

  return (
    <div style={{
      position: 'fixed',
      bottom: '20px',
      left: '10px',
      right: '10px',
      background: '#1a1a1a',
      color: 'white',
      padding: '15px',
      borderRadius: '12px',
      zIndex: 9999,
      display: 'flex',
      flexDirection: 'column',
      gap: '10px',
      border: '1px solid #333'
    }}>


     

<div style={{ fontSize: '14px', fontWeight: '500' }}>
        🚗  Instalar central car! ?
</div>

      

      <div style={{ display: 'flex', gap: '10px' }}>
        <button onClick={handleInstall} style={{
          flex: 1,
          background: '#fff',
          color: '#000',
          border: 'none',
          padding: '8px',
          borderRadius: '6px',
          fontWeight: 'bold',
          cursor: 'pointer'
        }}>
          Instalar
        </button>

        <button onClick={() => setShowBanner(false)} style={{
          flex: 1,
          background: '#333',
          color: '#fff',
          border: 'none',
          padding: '8px',
          borderRadius: '6px',
          cursor: 'pointer'
        }}>
          Depois
        </button>
      </div>
    </div>
  );
}
