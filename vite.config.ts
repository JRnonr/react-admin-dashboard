import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vitejs.dev/config/
export default defineConfig(() => {
  const enableSplit = process.env.SPLIT_CHUNKS !== '0'
  return {
    plugins: [react()],
    build: {
      target: "esnext",
      chunkSizeWarningLimit: 1500,
      rollupOptions: {
        output: {
          manualChunks: enableSplit ? {
            react: ['react', 'react-dom'],
            antd: ['antd'],
            charts: ['recharts'],
            excel: ['exceljs', 'file-saver']
          } : undefined
        }
      }
    },
    server: {
      proxy: {
        '/api': {
          target: 'http://localhost:3001',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, '')
        }
      }
    }
  }
})
