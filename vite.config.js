import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    // 把 /api 代理到本地后端，便于前后端联调
    proxy: {
      "/api": "http://localhost:3001",
    },
  },
});
