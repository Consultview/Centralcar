import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev
export default defineConfig({
  plugins: [react()],
  
  // ATIVO: Libera qualquer host/domínio
  preview: {
    allowedHosts: true
  }

  /*
  // RESERVA (Comentado): Libera apenas o site do Render
  preview: {
    allowedHosts: ['centralcar.onrender.com']
  }
  */
})
