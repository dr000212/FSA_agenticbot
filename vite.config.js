import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const apiUrl = env.VITE_API_URL;
  const proxyTarget = apiUrl ? new URL(apiUrl) : null;

  return {
    plugins: [react()],
    server: proxyTarget
      ? {
          proxy: {
            "/api/ask": {
              target: proxyTarget.origin,
              changeOrigin: true,
              rewrite: () => proxyTarget.pathname,
            },
          },
        }
      : undefined,
  };
});
