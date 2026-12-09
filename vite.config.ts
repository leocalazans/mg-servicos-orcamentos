import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

/**
 * A autenticação do app é feita no front-end com o Supabase Auth
 * (ver `src/components/LoginPage.tsx` e `src/App.tsx`).
 * Não há mais HTTP Basic Auth nem middleware na borda da Vercel.
 */
export default defineConfig({
  plugins: [react(), tailwindcss()],
  envPrefix: ['VITE_', 'OPENROUTER_'],
})
