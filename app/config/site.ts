/** Constantes del sitio. */
export const site = {
  name: "Simulador examen piloto UAS",
  /** Origen público donde GitHub Pages sirve el sitio. */
  origin: "https://jmtamayo.github.io",
  /** Debe coincidir con `basename` en react-router.config.ts y `base` en vite.config.ts. */
  basePath: "/simulador-uas-colombia/",
  repository: "https://github.com/JMTamayo/simulador-uas-colombia",
  description:
    "Simulador independiente del examen teórico para el certificado de idoneidad de piloto UAS, categoría específica, con el banco de preguntas publicado por la Aerocivil.",
} as const;

/**
 * Documento del que sale app/data/banco.json. Al regenerar el banco con una
 * versión nueva del PDF, actualiza estos datos.
 */
export const fuente = {
  documento:
    "Banco de preguntas evaluación virtual para certificado de idoneidad categoría específica, piloto UAS",
  archivo: "PILOTO UAS V3.pdf",
  actualizacion: "Abril de 2025",
  contenido: "80 páginas, 415 preguntas en 10 temas",
  descargado: "14 de diciembre de 2026",
  oficial: "https://www.aerocivil.gov.co",
} as const;
