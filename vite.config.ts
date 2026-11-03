import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages:
//  - リポジトリ名が「KinnikuChanDayo.github.io」なら "/"（ルート）で公開される
//  - それ以外（例: kinniku-site）なら "/kinniku-site/" のようにリポジトリ名が入る
// GitHub Actions では BASE_PATH を自動で渡す（.github/workflows/deploy.yml）。手元では "/" のまま。
export default defineConfig({
  plugins: [react()],
  base: process.env.BASE_PATH || "/",
});
