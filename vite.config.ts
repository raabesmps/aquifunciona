import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vitest/config'

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [vue()],
  build: {
    // Só o que está em /_app leva hash no nome e pode ter cache imutável.
    assetsDir: '_app',
    manifest: !isSsrBuild,
    // companion.ts é o script leve das páginas de recrutadores, fora do Vue.
    rollupOptions: isSsrBuild ? {} : { input: { main: 'index.html', companion: 'src/companion.ts' } },
    copyPublicDir: !isSsrBuild,
  },
  test: {
    include: ['tests/unit/**/*.spec.ts'],
  },
}))
