import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// 1. Primeiro renderiza o aplicativo React normalmente
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// 2. Depois, totalmente fora do render, ativa o Service Worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then(reg => console.log('Service Worker ativo!', reg))
      .catch(err => console.log('Erro no Service Worker:', err));
  });
}
