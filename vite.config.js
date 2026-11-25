import { fileURLToPath, URL } from 'node:url'

import vue from '@vitejs/plugin-vue'
import { polyfillNode } from 'esbuild-plugin-polyfill-node'
import { defineConfig, loadEnv } from 'vite'
import viteCompression from 'vite-plugin-compression'
// import VueDevTools from 'vite-plugin-vue-devtools'
import svgLoader from 'vite-svg-loader'
import { visualizer } from 'rollup-plugin-visualizer'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // const env = loadEnv(mode, process.cwd())
  return {
    // define: {
    //   'process.env': env
    // },
    base: '/HeatFlowMapping', // Use relative paths for assets so we can serve app from subpath (e.g. heatflow.world/map/)
    assetsInclude: ['**/*.yaml', '**/*.geojson', '**/*.svg'],
    plugins: [vue(), viteCompression(), svgLoader(), visualizer({ open: true, gzipSize: true })], // VueDevTools()
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url))
      }
    },
    build: {
      minify: false,
      target: 'esnext',
      sourcemap: false
    },
    optimizeDeps: {
      esbuildOptions: {
        // Node.js global to browser globalThis

        define: {
          global: 'globalThis'
        },
        // Enable esbuild polyfill plugins
        plugins: [
          polyfillNode({
            buffer: true
          })
        ]
      }
    }
  }
})
