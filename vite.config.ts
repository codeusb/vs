import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: "./", // 兼容根路径 (Cloudflare Pages) 与子路径 (GitHub Pages)
  // build: {
  //   outDir: 'dist',
  //   assetsDir: 'assets',
  //   sourcemap: false,
  //   minify: 'terser',
  //   rollupOptions: {
  //     output: {
  //       manualChunks: {
  //         vendor: ['react', 'react-dom'],
  //       }
  //     }
  //   }
  // }
});
