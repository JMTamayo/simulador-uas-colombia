import { fuente } from "~/config/site";

/** Encabezado: título, dron ilustrado y aviso de responsabilidad. */
export function Hero() {
  const ficha: [string, string][] = [
    ["Documento fuente", fuente.documento],
    ["Archivo", fuente.archivo],
    ["Actualización", fuente.actualizacion],
    ["Contenido", fuente.contenido],
    ["Descargado", fuente.descargado],
  ];

  return (
    <header className="hero band">
      <div className="wrap hgrid">
        <div>
          <p className="kick">
            Certificado de idoneidad de piloto UAS · Categoría específica
          </p>
          <h1>Prepárate para el examen de piloto UAS</h1>
        </div>
        <Drone />
      </div>
      <div className="wrap">
        <div className="notice" role="note">
          <b>Aviso importante</b>
          <p>
            Esta es una herramienta de práctica independiente. No es un servicio
            de la Aerocivil ni está avalada por ella. Las preguntas se tomaron
            del banco que publica la Aerocivil, pero esta página no lo reemplaza
            y puede tener errores de transcripción o estar desactualizada.
          </p>
          <dl className="doc">
            {ficha.map(([k, v]) => (
              <div key={k} style={{ display: "contents" }}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <p>
            Si la Aerocivil publica una versión más reciente del banco, este
            simulador puede no incluir sus cambios.
          </p>
          <p>
            El puntaje que obtengas aquí es solo una referencia de estudio: no
            equivale a tu calificación oficial ni la predice. No nos hacemos
            responsables por el resultado del examen real ni por decisiones
            tomadas con base en este simulador. La fuente oficial siempre será
            la página de la Aerocivil:{" "}
            <a href={fuente.oficial}>www.aerocivil.gov.co</a>.
          </p>
        </div>
      </div>
    </header>
  );
}

function Drone() {
  return (
    <svg className="drone" viewBox="0 0 320 230" aria-hidden="true">
      <defs>
        <radialGradient id="glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ff8a3d" stopOpacity=".35" />
          <stop offset="1" stopColor="#ff4f00" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#c3c8cf" />
        </linearGradient>
      </defs>
      <circle cx="250" cy="60" r="70" fill="url(#glow)" />
      <path
        d="M8 214C70 170 96 214 150 160S236 120 252 96"
        fill="none"
        stroke="#0b1f33"
        strokeOpacity=".35"
        strokeWidth="2"
        strokeDasharray="5 9"
        strokeLinecap="round"
      />
      <g fill="#fff" stroke="#ff4f00" strokeWidth="2.5">
        <circle cx="8" cy="214" r="5" />
        <circle cx="150" cy="160" r="5" />
      </g>
      <ellipse cx="196" cy="206" rx="70" ry="8" fill="#0b1f33" opacity=".12" />
      <g className="hov">
        <g transform="translate(196 104)">
          <g stroke="#8f96a1" strokeWidth="7" strokeLinecap="round">
            <path d="M-22-10L-74-36M22-10L74-36M-22 10L-74 30M22 10L74 30" />
          </g>
          <g fill="#5c636e">
            <rect x="-80" y="-48" width="12" height="16" rx="3" />
            <rect x="68" y="-48" width="12" height="16" rx="3" />
            <rect x="-80" y="22" width="12" height="16" rx="3" />
            <rect x="68" y="22" width="12" height="16" rx="3" />
          </g>
          <g
            fill="#0b1f33"
            fillOpacity=".08"
            stroke="#0b1f33"
            strokeOpacity=".35"
            strokeWidth="1.5"
          >
            <ellipse cx="-74" cy="-50" rx="44" ry="7" />
            <ellipse cx="74" cy="-50" rx="44" ry="7" />
            <ellipse cx="-74" cy="20" rx="44" ry="7" />
            <ellipse cx="74" cy="20" rx="44" ry="7" />
          </g>
          <rect
            x="-34"
            y="-20"
            width="68"
            height="40"
            rx="14"
            fill="url(#body)"
          />
          <path
            d="M-34 4h68v2a14 14 0 0 1-14 14h-40a14 14 0 0 1-14-14z"
            fill="#8f96a1"
          />
          <rect
            x="-20"
            y="-14"
            width="40"
            height="8"
            rx="4"
            fill="#0b1f33"
            opacity=".85"
          />
          <circle cx="26" cy="-10" r="3" fill="#ff4f00" />
          <path d="M-8 20v8M8 20v8" stroke="#6b727d" strokeWidth="3" />
          <rect x="-14" y="27" width="28" height="18" rx="7" fill="#2a3340" />
          <circle
            cx="0"
            cy="36"
            r="6"
            fill="#0b1f33"
            stroke="#5c7cfa"
            strokeWidth="2"
          />
        </g>
      </g>
    </svg>
  );
}
