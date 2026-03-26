import path, { dirname } from 'path'
import { fileURLToPath } from 'url'

import react from '@vitejs/plugin-react'
import { visualizer } from 'rollup-plugin-visualizer'
import { defineConfig } from 'vite'
import eslintPlugin from 'vite-plugin-eslint2'

const __dirname = dirname(fileURLToPath(import.meta.url))

export default defineConfig(() => {
  return {
    build: {
      outDir: 'build',
      sourcemap: false,
      chunkSizeWarningLimit: 500,
      rollupOptions: {
        output: {
          sourcemapExcludeSources: true,
          manualChunks: {
            // Core React vendor chunk
            'vendor-react': ['react', 'react-dom'],

            // Routing
            'vendor-router': ['react-router-dom'],

            // Azure authentication
            'vendor-azure': ['@azure/msal-browser', '@azure/msal-react'],

            // MUI Core - split for better caching
            'vendor-mui-core': ['@mui/material'],
            'vendor-mui-icons': ['@mui/icons-material'],
            'vendor-mui-lab': ['@mui/lab'],
            'vendor-mui-charts': ['@mui/x-charts'],
            'vendor-mui-date-pickers': ['@mui/x-date-pickers'],

            // Charts - large library, separate chunk
            'vendor-highcharts': ['highcharts', 'highcharts-react-official'],

            // Drag and drop libraries
            'vendor-dnd': [
              '@dnd-kit/core',
              '@dnd-kit/sortable',
              '@dnd-kit/utilities',
              '@hello-pangea/dnd'
            ],

            // Utility libraries
            'vendor-utils': ['axios', 'lodash', 'clsx'],

            // Date utilities
            'vendor-date': ['date-fns'],

            // Select and form components
            'vendor-forms': ['react-select', 'react-dropzone'],

            // File utilities
            'vendor-files': ['file-saver', 'jszip', 'html-to-image'],

            // Material table
            'vendor-table': ['@material-table/core']
          }
        }
      }
    },
    plugins: [
      react(),
      eslintPlugin({
        include: ['./src/**/*.tsx', './src/**/*.ts', './src/**/*.js'],
        exclude: ['node_modules/**', 'dist', 'build'],
        emitError: false
      }),
      visualizer({
        filename: 'build/stats.html',
        open: false,
        gzipSize: true,
        brotliSize: true
      })
    ],
    optimizeDeps: {
      include: ['@mui/material/Tooltip', 'react-toastify'],
      esbuildOptions: {
        sourcemap: false
      }
    },
    test: {
      globals: true,
      environment: 'jsdom',
      setupFiles: ['src/tests/setup.tsx']
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, 'src')
      }
    },
    server: {
      allowedHosts: ['.e2b.app'],
      port: 3000
    }
  }
})
