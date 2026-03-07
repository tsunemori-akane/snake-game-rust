import { defineConfig, searchForWorkspaceRoot } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [["babel-plugin-react-compiler"]],
      },
    }),
    tailwindcss(),
    tsconfigPaths(),
  ],

  server: {
    port: 8080,
    strictPort: true,
    hmr: {
      protocol: "ws",
      host: "localhost",
    },
    fs: {
      // Allow serving files from one level up to the project root
      allow: [
        // search up for workspace root
        searchForWorkspaceRoot(process.cwd()),
        "../pkg",
      ],
    },
  },
});
