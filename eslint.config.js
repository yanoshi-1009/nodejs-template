//
import { defineConfig } from "eslint/config";
import cybozuEslintConfig from "@cybozu/eslint-config/presets/node-typescript-prettier";

export default defineConfig([
  ...cybozuEslintConfig,
  {
    rules: {
      "n/no-unpublished-import": "off"
    },
    ignores: ["node_modules"]
  }
]);
