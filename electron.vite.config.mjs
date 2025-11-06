import { resolve } from "path";
import { defineConfig, externalizeDepsPlugin } from "electron-vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  main: {
    plugins: [externalizeDepsPlugin()],
  },
  preload: {
    entry: "src/preload/index.js",
    plugins: [externalizeDepsPlugin()],
  },
  renderer: {
    resolve: {
      alias: {
        "@renderer": resolve("src/renderer/src"),
      },
    },
    plugins: [react(), tailwindcss()],
  },
  define: {
    "process.env.CSP": `'default-src 'self'; connect-src http://localhost:3000 http://localhost:5173; img-src 'self' data: https:; style-src 'self' 'unsafe-inline'; script-src 'self';'`,
  },
});
