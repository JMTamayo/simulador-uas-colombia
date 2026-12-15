import type { Config } from "@react-router/dev/config";

export default {
  // GitHub Pages only serves static files: there is no server.
  ssr: false,
  // The site lives at https://jmtamayo.github.io/simulador-uas-colombia/
  basename: "/simulador-uas-colombia/",
  // Render real HTML for the only page at build time.
  prerender: ["/"],
} satisfies Config;
