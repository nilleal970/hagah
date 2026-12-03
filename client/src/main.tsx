import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { ThemeProvider } from './context/ThemeContext';
import './index.css';

import { registerSW } from 'virtual:pwa-register';

// Registro com auto-update imediato e verificação periódica / ao focar a página
const updateSW = registerSW({
  immediate: true,
  onNeedRefresh() {
    updateSW(true);
  },
  onOfflineReady() {
    console.log('[Hagah PWA] Pronto para funcionamento offline.');
  }
});

// Forçar checagem de atualizações sempre que o usuário reabrir ou retornar ao app/PWA
if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      navigator.serviceWorker.getRegistration().then((reg) => {
        reg?.update();
      });
    }
  });

  // Checagem periódica a cada 1 hora
  setInterval(() => {
    navigator.serviceWorker.getRegistration().then((reg) => {
      reg?.update();
    });
  }, 60 * 60 * 1000);
}

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </React.StrictMode>
);

