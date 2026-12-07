import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import astro from "eslint-plugin-astro";
import tseslint from "typescript-eslint";

export default defineConfig(
  globalIgnores([".astro/", "dist/", ".agents/", ".codex/", ".aws/"]),
  { files: ["**/*.js"], extends: [js.configs.recommended] },
  { files: ["**/*.ts"], extends: [tseslint.configs.recommended] },
  astro.configs.recommended,
);
