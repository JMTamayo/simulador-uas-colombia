import { useState } from "react";
import { byId, type Exam, fmt, grade, PASS, split } from "~/features/exam/exam";

type Props = {
  exam: Exam;
  onAgain: () => void;
  onHome: () => void;
};

const LETRAS = "ABCD";

export function ResultsView({ exam, onAgain, onHome }: Props) {
  const [filtro, setFiltro] = useState<"bad" | "all">("bad");
  const g = grade(exam);
  const color = g.pass ? "var(--ok)" : "var(--bad)";
  const minimo = Math.ceil((g.total * PASS) / 100);

  const stats: [string, string | number][] = [
    ["Correctas", g.ok],
    ["Incorrectas", g.total - g.ok - g.blank],
    ["Sin responder", g.blank],
    ["Tiempo usado", fmt((exam.fin ?? Date.now()) - exam.start)],
  ];

  const repaso = exam.ids
    .map((id, i) => ({ q: byId[id], i, a: exam.ans[i] }))
    .filter((x) => filtro === "all" || x.a !== x.q.correcta);

  return (
    <section className="band">
      <div className="wrap">
        <h1>
          {exam.timeout ? "Se acabó el tiempo. " : ""}
          {g.pass ? "Aprobado" : "Todavía no alcanza"}
        </h1>
        <div className="verdict">
          <div
            className="gauge"
            style={{
              background: `radial-gradient(closest-side,var(--card) 78%,transparent 79%),conic-gradient(${color} ${g.pct}%,var(--line) 0)`,
            }}
          >
            <b>{String(g.pct).replace(".", ",")} %</b>
          </div>
          <div>
            <span className="tag" style={{ background: color }}>
              {g.pass
                ? `Supera el ${PASS} %`
                : `Necesitas ${PASS} %: ${minimo} correctas`}
            </span>
            <div className="stats">
              {stats.map(([k, v]) => (
                <div key={k}>
                  <b>{v}</b>
                  {k}
                </div>
              ))}
            </div>
            <div className="nav">
              <button type="button" className="pri" onClick={onAgain}>
                Repetir este modo
              </button>
              <button type="button" onClick={onHome}>
                Volver al inicio
              </button>
            </div>
          </div>
        </div>

        <h2 style={{ marginTop: 28 }}>Resultado por tema</h2>
        <div className="temas" style={{ marginTop: 8 }}>
          {g.porTema.map((t) => {
            const p = (t.ok / t.total) * 100;
            return (
              <div className="tema" key={t.tema}>
                <span>{t.tema}</span>
                <div className="bar">
                  <i
                    style={{
                      width: `${p}%`,
                      background: p >= PASS ? "var(--ok)" : "var(--bad)",
                    }}
                  />
                </div>
                <b>
                  {t.ok}/{t.total}
                </b>
              </div>
            );
          })}
        </div>

        <div className="filters">
          <h2 style={{ margin: 0, flex: 1 }}>Repaso</h2>
          <label htmlFor="selRv" className="hidden">
            Qué preguntas ver
          </label>
          <select
            id="selRv"
            value={filtro}
            onChange={(e) => setFiltro(e.target.value as "bad" | "all")}
          >
            <option value="bad">Solo errores y sin responder</option>
            <option value="all">Todas las preguntas</option>
          </select>
        </div>
        <div className="rv">
          {repaso.length === 0 && (
            <p className="mute">
              No tienes errores. Todas las respuestas fueron correctas.
            </p>
          )}
          {repaso.map(({ q, i, a }) => {
            const { text, stmts } = split(q);
            const estado =
              a == null
                ? "sin responder"
                : a === q.correcta
                  ? "correcta"
                  : "incorrecta";
            return (
              <div className="qcard" key={q.id}>
                <div className="qmeta">
                  <span>
                    Pregunta {i + 1} · {estado}
                  </span>
                  <span>{q.tema}</span>
                </div>
                <div className="qtext">{text}</div>
                {stmts.length > 0 && (
                  <ul className="stmts">
                    {stmts.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                )}
                <div className="opts">
                  {q.opciones.map((o, j) => (
                    <div
                      key={o}
                      className={
                        j === q.correcta
                          ? "opt ok"
                          : j === a
                            ? "opt bad"
                            : "opt"
                      }
                    >
                      <span className="k">{LETRAS[j]}</span>
                      <span>
                        {o}
                        {j === a && j !== q.correcta && (
                          <span className="mute"> (tu respuesta)</span>
                        )}
                      </span>
                    </div>
                  ))}
                </div>
                {q.fuente && <div className="src">Fuente: {q.fuente}</div>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
