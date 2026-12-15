# Simulador del examen de piloto UAS · Colombia

Simulador del examen teórico para el **certificado de idoneidad de piloto UAS, categoría específica**, con el banco de preguntas que publica la Aerocivil.

Se publica con GitHub Pages en https://jmtamayo.github.io/simulador-uas-colombia/.

> **Aviso.** Es una herramienta de práctica independiente: no es un servicio de la Aerocivil ni está avalada por ella. No reemplaza el banco oficial, y el puntaje que da no equivale a la calificación oficial ni la predice. La fuente oficial siempre es [www.aerocivil.gov.co](https://www.aerocivil.gov.co).

## Qué hace

- **Simulacro:** 50 preguntas al azar de todo el banco, con 45 minutos. Para aprobar toma como referencia el 75 %.
- **Práctica por tema:** las preguntas de un solo tema, sin límite de tiempo.
- **Banco completo:** las 415 preguntas en orden aleatorio, sin límite de tiempo.
- **Resultados:** puntaje, aciertos por tema y repaso de errores con la respuesta correcta y la norma que la sustenta.
- El examen en curso y los aciertos por pregunta se guardan en el navegador (`localStorage`).

## Banco de preguntas

`app/data/banco.json` se genera desde el PDF oficial con `scripts/extraer_banco.py`:

| Dato          | Valor                                                                                                |
| ------------- | ---------------------------------------------------------------------------------------------------- |
| Documento     | Banco de preguntas evaluación virtual para certificado de idoneidad categoría específica, piloto UAS |
| Archivo       | `PILOTO UAS V3.pdf`                                                                                  |
| Actualización | Abril de 2025                                                                                        |
| Contenido     | 80 páginas, 415 preguntas en 10 temas                                                                |
| Descargado    | 14 de diciembre de 2026                                                                              |

El PDF no se guarda en el repositorio. Para actualizar el banco con una versión nueva:

1. Descarga el PDF desde el sitio de la Aerocivil.
2. Instala `pdftotext` (en macOS: `brew install poppler`).
3. Ejecuta `make banco PDF="ruta/al/archivo.pdf"`. El script valida que cada pregunta tenga entre 2 y 4 opciones y una sola correcta; si algo no cuadra, lo imprime y termina con error.
4. Actualiza los datos del documento en `app/config/site.ts` (`fuente`) y en este README.

Cada pregunta queda así:

```json
{
  "id": "2-26",
  "tema": "RAC 100",
  "n": 26,
  "pregunta": "La distancia horizontal máxima…",
  "opciones": ["500 mts.", "750 mts.", "500 ft."],
  "correcta": 1,
  "fuente": "Capítulo C – 100.215 …"
}
```

## Stack

- **React 19 + TypeScript** con **React Router 8** en modo framework, prerenderizado y sin servidor.
- **Vite 8** para compilar.
- **CSS propio** en `app/app.css`, solo en modo claro, con la tipografía **B612** (diseñada por Airbus para cabinas de vuelo) desde `@fontsource`.
- **Biome** para lint y formato.

## Desarrollo

Necesita Node 22 o superior (ver `.nvmrc`). Ejecuta `make` para ver los atajos:

```bash
make install    # instala dependencias
make dev        # servidor de desarrollo con recarga en vivo
make check      # lint, tipos y build (lo que corre CI)
make preview    # compila y sirve el sitio en http://localhost:4173/simulador-uas-colombia/
make format     # corrige el formato
```

## Estructura

```
app/
├── root.tsx                  documento HTML y página de error
├── routes.ts                 lista de rutas (una sola página)
├── routes/home.tsx           alterna entre inicio, examen y resultados
├── components/               piezas compartidas (diálogo de confirmación)
├── features/
│   ├── home/                 encabezado, aviso, simulacro y tarjetas de temas
│   ├── exam/                 lógica del examen (exam.ts) y vista de preguntas
│   └── results/              puntaje, resultado por tema y repaso
├── data/banco.json           banco de preguntas extraído del PDF
├── config/site.ts            constantes del sitio y datos del documento fuente
└── app.css                   estilos
scripts/
├── extraer_banco.py          PDF → app/data/banco.json
└── postbuild.mjs             adapta la salida del build a GitHub Pages
.github/workflows/            CI en cada PR, publicación al fusionar en main
```

## Flujo de trabajo

`main` está protegida: los cambios entran por pull request y deben pasar CI (lint, tipos y build). Los administradores del repositorio pueden saltarse la regla al fusionar un PR.
