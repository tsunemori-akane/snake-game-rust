import { defineConfig, searchForWorkspaceRoot } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [["babel-plugin-react-compiler"]],
      },
    }),
  ],
  server: {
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
