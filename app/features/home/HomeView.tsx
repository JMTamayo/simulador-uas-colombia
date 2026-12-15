import { useEffect, useState } from "react";
import {
  BANK,
  type Exam,
  fmt,
  loadStats,
  type Mode,
  PASS,
  SIMULACRO,
  type Stats,
  TEMAS,
} from "~/features/exam/exam";
import { Hero } from "./Hero";
import { TOPICS } from "./topics";

const NOMBRE: Record<Mode, string> = {
  sim: "un simulacro",
  all: "una práctica",
};

type Props = {
  /** Examen guardado sin terminar, para ofrecer continuarlo. */
  pending: Exam | null;
  onStart: (mode: Mode, tema?: string) => void;
  onResume: () => void;
};

export function HomeView({ pending, onStart, onResume }: Props) {
  // Lo acertado se lee del navegador después de montar, para que el HTML
  // prerenderizado y el primer render del cliente coincidan.
  const [stats, setStats] = useState<Stats>({});
  useEffect(() => setStats(loadStats()), []);

  const minCorrectas = Math.ceil((SIMULACRO.preguntas * PASS) / 100);

  return (
    <section>
      <Hero />
      <div className="band">
        <div className="wrap">
          {pending && <Resume exam={pending} onResume={onResume} />}

          <div className="mode">
            <div>
              <h2>Simulacro</h2>
              <div className="facts">
                <div className="big">
                  {SIMULACRO.preguntas}
                  <small>preguntas</small>
                </div>
                <div className="big">
                  {SIMULACRO.minutos}
                  <small>min</small>
                </div>
              </div>
            </div>
            <div className="sd">
              <p className="mute">
                Preguntas al azar de todos los temas, como en el examen. Para
                aprobar se toma como referencia el {PASS}&nbsp;%: al menos{" "}
                {minCorrectas} respuestas correctas. Al terminar ves tu puntaje
                y repasas los errores.
              </p>
              <button
                type="button"
                className="pri"
                onClick={() => onStart("sim")}
              >
                Empezar simulacro
              </button>
            </div>
          </div>

          <div className="thead">
            <h2 style={{ margin: 0 }}>Practica por tema</h2>
            <p className="mute">
              Toca un tema para practicar solo esas preguntas, sin límite de
              tiempo. La barra muestra cuántas has acertado.
            </p>
          </div>
          <div className="cards">
            {TEMAS.map((tema) => (
              <TopicCard
                key={tema}
                tema={tema}
                stats={stats}
                onPick={() => onStart("all", tema)}
              />
            ))}
          </div>

          <button type="button" className="full" onClick={() => onStart("all")}>
            <span>
              <b>Presentar el banco completo</b>
              <span>
                Las {BANK.length} preguntas en orden aleatorio, sin límite de
                tiempo
              </span>
            </span>
            <span className="arr" aria-hidden="true">
              →
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}

function Resume({ exam, onResume }: { exam: Exam; onResume: () => void }) {
  const answered = exam.ans.filter((a) => a != null).length;
  const left = exam.end ? `, quedan ${fmt(exam.end - Date.now())}` : "";
  return (
    <div className="resume">
      <span>
        Tienes {NOMBRE[exam.mode]} en curso: {answered} de {exam.ids.length}{" "}
        respondidas{left}.
      </span>
      <button type="button" onClick={onResume}>
        Continuar
      </button>
    </div>
  );
}

function TopicCard({
  tema,
  stats,
  onPick,
}: {
  tema: string;
  stats: Stats;
  onPick: () => void;
}) {
  const qs = BANK.filter((q) => q.tema === tema);
  const ok = qs.filter((q) => stats[q.id] === 1).length;
  const seen = qs.some((q) => q.id in stats);
  const meta = TOPICS[tema] ?? { color: "#444", desc: "", icon: null };

  return (
    <button
      type="button"
      className="tc"
      style={{ "--c": meta.color } as React.CSSProperties}
      onClick={onPick}
    >
      <div className="art">
        <div className="num">
          {qs.length}
          <small>preguntas</small>
        </div>
        <svg viewBox="0 0 48 48" aria-hidden="true">
          {meta.icon}
        </svg>
      </div>
      <div className="body">
        <h3>{tema}</h3>
        <p>{meta.desc}</p>
        <div className="dom">
          <span>
            {seen ? `${ok} de ${qs.length} acertadas` : "Aún sin practicar"}
          </span>
          <div className="bar">
            <i style={{ width: `${(ok / qs.length) * 100}%` }} />
          </div>
        </div>
        <span className="go">Practicar</span>
      </div>
    </button>
  );
}
