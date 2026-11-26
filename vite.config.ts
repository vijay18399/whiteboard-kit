import { defineConfig } from 'vite';
import dts from 'vite-plugin-dts';
import { resolve } from 'path';

// https://vitejs.dev/config/
export default defineConfig({
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'WhiteboardKit',
      fileName: (format) => {
        if (format === 'es') return 'index.js';
        if (format === 'cjs') return 'index.cjs';
        return 'index.umd.js';
      },
      formats: ['es', 'cjs', 'umd']
    },
    rollupOptions: {
      // Keep fabric external as users load standard fabric.min.js on CDN.
      // Lit is bundled so standalone script tags / UMD consumers work immediately out of the box!
      external: ['fabric'],
      output: {
        globals: {
          fabric: 'fabric'
        }
      }
    }
  },
  plugins: [
    dts({
      insertTypesEntry: true
    })
  ]
});

