import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm', 'cjs'],
  dts: true,
  sourcemap: true,
  clean: true,
  // Bundle CSS modules into a single index.css
  injectStyle: false,
  external: ['react', 'react-dom'],
});
