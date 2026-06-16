import { defineConfig, loadEnv } from 'vite'
import path from 'path'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  console.log("MODE:", mode);
  console.log("PORT:", env.VITE_APP_PORT);

  return {
    plugins: [
      react(),
      tailwindcss(),
    ],
    test: {
  globals: true,
  environment: "jsdom",
  setupFiles: "./src/test/test.js",
},

    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },

    server: {
      port: Number(env.VITE_APP_PORT) || 5173,
      //port:9999,

      open: true,
      strictPort: true,
    },
  }
})