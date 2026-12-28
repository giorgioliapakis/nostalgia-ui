import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = defineConfig([
  ...nextVitals,
  {
    // New in the 16.5 preset. The flagged effects are deliberate (reading
    // matchMedia, timers, the WindowShade roll), so report, don't fail.
    rules: {
      "react-hooks/set-state-in-effect": "warn",
      "react-hooks/use-memo": "warn",
    },
  },
  globalIgnores([".context/**", ".next/**", "out/**", "build/**", "public/r/**", "next-env.d.ts"]),
]);

export default eslintConfig;
