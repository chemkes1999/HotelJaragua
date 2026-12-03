import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return;
          if (id.includes('react-dom') || id.includes('scheduler')) return 'react';
          if (/node_modules[\\/]react[\\/]/.test(id)) return 'react';
          if (/motion-dom|motion-utils|framer-motion/.test(id)) return 'motion';
          if (id.includes('lucide-react')) return 'icons';
          if (id.includes('qrcode')) return 'qr';
        },
      },
    },
  },
  preview: {
    allowedHosts: true,
  },
});
