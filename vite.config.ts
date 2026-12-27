import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const repository = process.env.GITHUB_REPOSITORY?.split("/")[1];
const owner = process.env.GITHUB_REPOSITORY?.split("/")[0];
const isUserSite = Boolean(repository && owner && repository === `${owner}.github.io`);

export default defineConfig({
  plugins: [react()],
  base: repository && !isUserSite ? `/${repository}/` : "/",
  build: { assetsInlineLimit: 4_096, cssCodeSplit: true, sourcemap: false }
});