import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // Load environment variables based on mode
  const env = loadEnv(mode, process.cwd(), '');
  
  return {
    base: mode === 'production' ? '/revamp_adpg_presence_ui/' : '/',
    server: {
      host: "::",
      port: mode === 'development' ? 4500 : mode === 'staging' ? 4501 : 4502,
      strictPort: true,
    },
    plugins: [
      react(),
      // Add development-specific plugins here if needed
    ].filter(Boolean),
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
        "@/components": path.resolve(__dirname, "./src/components"),
        "@/features": path.resolve(__dirname, "./src/features"),
        "@/hooks": path.resolve(__dirname, "./src/hooks"),
        "@/services": path.resolve(__dirname, "./src/services"),
        "@/store": path.resolve(__dirname, "./src/store"),
        "@/utils": path.resolve(__dirname, "./src/utils"),
        "@/types": path.resolve(__dirname, "./src/types"),
        "@/constants": path.resolve(__dirname, "./src/constants"),
        "@/context": path.resolve(__dirname, "./src/context"),
        "@/assets": path.resolve(__dirname, "./src/assets"),
        "@/lib": path.resolve(__dirname, "./src/lib"),
      },
    },
    define: {
      // Make environment variables available at build time
      'process.env.NODE_ENV': JSON.stringify(mode),
    },
    build: {
      // Optimize build for production
      minify: mode === 'production',
      sourcemap: mode !== 'production',
      rollupOptions: {
        output: {
          manualChunks: {
            vendor: ['react', 'react-dom'],
            router: ['react-router-dom'],
            state: ['@reduxjs/toolkit', 'react-redux'],
            query: ['@tanstack/react-query'],
          },
        },
      },
    },
  };
});
