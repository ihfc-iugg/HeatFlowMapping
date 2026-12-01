// vite.config.js
import { fileURLToPath, URL } from 'node:url'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'
import viteCompression from 'vite-plugin-compression'
import svgLoader from 'vite-svg-loader'
import { visualizer } from 'rollup-plugin-visualizer'

export default defineConfig(({ command }) => {
  const isBuild = command === 'build'
  const analyze = process.env.ANALYZE === 'true'
  const sourcemap = process.env.SOURCEMAP === 'true'

  return {
    // Must match the path the app is served from, e.g. https://example.com/HeatFlowMapping/
    base: '/explorer/',

    plugins: [
      vue(),
      svgLoader(),
      isBuild && viteCompression(),
      analyze && visualizer({ open: true, gzipSize: true, filename: 'dist/stats.html' })
    ],

    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url))
      }
    },

    define: {
      global: 'globalThis',
      'process.env': {}
    },

    optimizeDeps: {
      exclude: ['maplibre-gl']
    },

    build: {
      target: 'esnext',
      sourcemap
    }
  }
})
