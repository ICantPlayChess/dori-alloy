import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        logicPro: resolve(__dirname, 'logic-pro/index.html'),
        inLogicPro: resolve(__dirname, 'in/logic-pro/index.html'),
        store: resolve(__dirname, 'us/shop/goto/store/index.html'),
        buyMac: resolve(__dirname, 'us/shop/goto/buy_mac/index.html'),
        buyIpad: resolve(__dirname, 'us/shop/goto/buy_ipad/index.html'),
      },
    },
  },
});
