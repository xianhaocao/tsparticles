import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { resolve } from 'path';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue()],
  build: {
    lib: {
      entry: resolve(__dirname, 'src/Particles.vue'),
      name: 'Vue3Particles',
      fileName: (format) => `tsparticles-vue3.${format}.js`,
    },
    rollupOptions: {
      external: ['vue', '@tsparticles/engine'],
      output: {
        // Provide global variables to use in the UMD build
        global: {
          vue: 'Vue',
          '@tsparticles/engine': 'tsParticles'
        }
      }
    }
  }
});
