import type { ReactNode } from "react";

/**
 * Color, descripción e ícono de cada tema. Las claves deben coincidir con el
 * campo `tema` de app/data/banco.json (ver TITLES en scripts/extraer_banco.py).
 * Los íconos son de línea, dibujados en una cuadrícula de 48×48.
 */
export const TOPICS: Record<
  string,
  { color: string; desc: string; icon: ReactNode }
> = {
  "Derecho aéreo y regulaciones": {
    color: "#1f4e8c",
    desc: "OACI, RAC, leyes colombianas y autoridades aeronáuticas.",
    icon: (
      <>
        <path d="M24 8v32M14 40h20M10 14h28M24 8l-2 6h4z" />
        <path d="M10 14l-6 13a6 6 0 0 0 12 0zM38 14l-6 13a6 6 0 0 0 12 0z" />
      </>
    ),
  },
  "RAC 100": {
    color: "#c23c00",
    desc: "Categorías, VLOS y BVLOS, certificados y restricciones.",
    icon: (
      <>
        <path d="M12 6h18l8 8v28H12z" />
        <path d="M30 6v8h8" />
        <path d="M18 22h14M18 28h14M18 34h9" />
      </>
    ),
  },
  "Aerodinámica básica": {
    color: "#0f7c8c",
    desc: "Sustentación, resistencia, perfiles y superficies de control.",
    icon: (
      <>
        <path d="M4 26c6-8 20-10 40-4-16 4-30 6-40 4z" />
        <path d="M2 14c10-3 22-3 34 0M6 36c10 2 22 2 36-3" />
        <path d="M40 10l4 4-4 4" />
      </>
    ),
  },
  "Meteorología aeronáutica": {
    color: "#3b5bdb",
    desc: "METAR, nubes, viento, visibilidad y fenómenos peligrosos.",
    icon: (
      <>
        <path d="M14 30a8 8 0 0 1 1-16 11 11 0 0 1 21 3 6.5 6.5 0 0 1 0 13z" />
        <path d="M24 30l-4 8h6l-3 8" />
      </>
    ),
  },
  "Navegación aérea": {
    color: "#2b8a3e",
    desc: "Espacio aéreo, cartas, coordenadas y sistemas GNSS.",
    icon: (
      <>
        <circle cx="24" cy="24" r="18" />
        <path d="M30 18l-4 8-8 4 4-8z" />
        <path d="M24 4v4M24 40v4M4 24h4M40 24h4" />
      </>
    ),
  },
  "Comunicaciones aeronáuticas": {
    color: "#7048e8",
    desc: "Fraseología, frecuencias y señales de emergencia.",
    icon: (
      <>
        <path d="M24 22v22M18 44h12M24 22l-6 22M24 22l6 22" />
        <circle cx="24" cy="18" r="3" />
        <path d="M16 10a11 11 0 0 0 0 16M32 10a11 11 0 0 1 0 16M10 5a18 18 0 0 0 0 26M38 5a18 18 0 0 1 0 26" />
      </>
    ),
  },
  "Factores humanos": {
    color: "#c2255c",
    desc: "Fatiga, estrés, conciencia situacional y decisiones.",
    icon: (
      <>
        <path d="M14 42v-8a12 12 0 0 1-2-18A13 13 0 0 1 37 22l3 7h-4v6h-7v7" />
        <path d="M22 20a4 4 0 0 1 7 1 4 4 0 0 1-3 6" />
      </>
    ),
  },
  "Gestión de la seguridad operacional (SMS)": {
    color: "#e8590c",
    desc: "Peligros, riesgos, reportes y cultura de seguridad.",
    icon: (
      <>
        <path d="M24 4l16 6v12c0 10-7 18-16 22C15 40 8 32 8 22V10z" />
        <path d="M17 24l5 5 9-10" />
      </>
    ),
  },
  "Conocimientos generales de las UA": {
    color: "#495057",
    desc: "Componentes, baterías, enlace C2, sensores y modos.",
    icon: (
      <>
        <rect x="18" y="20" width="12" height="8" rx="2" />
        <path d="M18 20l-7-7M30 20l7-7M18 28l-7 7M30 28l7 7" />
        <path d="M3 13h16M29 13h16M3 35h16M29 35h16" />
      </>
    ),
  },
  "Planificación de vuelo": {
    color: "#0b7285",
    desc: "NOTAM, preparación, listas de chequeo y permisos.",
    icon: (
      <>
        <path d="M4 10l12-4 16 6 12-4v30l-12 4-16-6-12 4z" />
        <path d="M16 6v30M32 12v30" />
        <path d="M10 30c4-2 6-10 12-8s6 8 14-4" />
      </>
    ),
  },
};
