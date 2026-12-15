import { reactRouter } from "@react-router/dev/vite";
import { defineConfig } from "vite";

export default defineConfig({
  // Must match `basename` in react-router.config.ts.
  base: "/simulador-uas-colombia/",
  plugins: [reactRouter()],
  resolve: {
    tsconfigPaths: true,
  },
});
