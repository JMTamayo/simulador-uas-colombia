// Adapts the `react-router build` output to GitHub Pages.
//
// With basename "/simulador-uas-colombia/", React Router prerenders the page
// into build/client/simulador-uas-colombia/, but GitHub Pages already serves
// build/client at /simulador-uas-colombia/. This script:
//   1. Moves the prerendered page from that folder to the root, replacing the
//      SPA fallback index.html.
//   2. Writes build/client/404.html: a static page that links back home.
//
// Keep basePath in sync with app/config/site.ts.
import {
  cpSync,
  existsSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";

const basePath = "/simulador-uas-colombia/";
const clientDir = "build/client";
const prerenderedDir = join(clientDir, basePath);

if (!existsSync(prerenderedDir)) {
  console.error("postbuild: unexpected build output. Did the basename change?");
  process.exit(1);
}

// 1. Prerendered page to the root.
cpSync(prerenderedDir, clientDir, { recursive: true });
rmSync(prerenderedDir, { recursive: true });

// 2. Static 404 page, styled with the site's CSS.
const css = readdirSync(join(clientDir, "assets")).find(
  (file) => file.startsWith("root-") && file.endsWith(".css"),
);
if (!css) {
  console.error("postbuild: site CSS (assets/root-*.css) not found.");
  process.exit(1);
}

writeFileSync(
  join(clientDir, "404.html"),
  `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<meta name="color-scheme" content="light">
<title>Página no encontrada · Simulador examen piloto UAS</title>
<link rel="icon" href="${basePath}favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="${basePath}assets/${css}">
</head>
<body>
<main class="band"><div class="wrap">
<h1>Página no encontrada</h1>
<p class="mute">Revisa la dirección o vuelve al simulador.</p>
<p><a class="full" style="display:inline-flex;width:auto" href="${basePath}"><b>Ir al simulador</b></a></p>
</div></main>
</body>
</html>
`,
);

console.log("postbuild: build/client is ready for GitHub Pages");
