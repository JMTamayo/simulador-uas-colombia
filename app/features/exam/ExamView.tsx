import { useEffect, useState } from "react";
import { ConfirmDialog } from "~/components/ConfirmDialog";
import { byId, type Exam, fmt, split } from "./exam";

type Props = {
  exam: Exam;
  onChange: (exam: Exam) => void;
  onFinish: (timeout: boolean) => void;
};

const LETRAS = "ABCD";

export function ExamView({ exam, onChange, onFinish }: Props) {
  const [now, setNow] = useState(() => Date.now());
  const [asking, setAsking] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(t);
  }, []);

  const timedOut = exam.end != null && now >= exam.end;
  useEffect(() => {
    if (timedOut) onFinish(true);
  }, [timedOut, onFinish]);

  const q = byId[exam.ids[exam.cur]];
  const { text, stmts } = split(q);
  const answered = exam.ans.filter((a) => a != null).length;
  const last = exam.cur === exam.ids.length - 1;

  const go = (i: number) => {
    if (i < 0 || i >= exam.ids.length) return;
    onChange({ ...exam, cur: i });
    window.scrollTo({ top: 0 });
  };
  const pick = (i: number) => {
    const ans = exam.ans.slice();
    ans[exam.cur] = ans[exam.cur] === i ? null : i;
    onChange({ ...exam, ans });
  };
  const toggleFlag = () => {
    const flag = exam.flag.slice();
    flag[exam.cur] = !flag[exam.cur];
    onChange({ ...exam, flag });
  };

  // Teclas: 1–4 responden, flechas para moverse.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (asking || (e.target as HTMLElement).tagName === "SELECT") return;
      if (e.key === "ArrowRight") go(exam.cur + 1);
      else if (e.key === "ArrowLeft") go(exam.cur - 1);
      else if (/^[1-4]$/.test(e.key) && Number(e.key) <= q.opciones.length)
        pick(Number(e.key) - 1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  });

  const clock = exam.end ? fmt(exam.end - now) : fmt(now - exam.start);
  const low =
    exam.end != null &&
    exam.dur != null &&
    exam.end - now < Math.min(5 * 60000, exam.dur * 0.1);
  const left = exam.ids.length - answered;
  const flagged = exam.flag.filter(Boolean).length;

  return (
    <section>
      <div className="top">
        <div className="wrap band" style={{ paddingBlock: 0 }}>
          <div className={low ? "clock low" : "clock"}>{clock}</div>
          <div className="prog">
            <div className="scale">
              <i style={{ width: `${(answered / exam.ids.length) * 100}%` }} />
            </div>
            <span>
              {answered} de {exam.ids.length} respondidas
            </span>
          </div>
          <button type="button" className="pri" onClick={() => setAsking(true)}>
            Terminar
          </button>
        </div>
      </div>

      <div className="band" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="qcard">
            <div className="qmeta">
              <span>
                Pregunta {exam.cur + 1} de {exam.ids.length}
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
              {q.opciones.map((o, i) => (
                <button
                  type="button"
                  key={o}
                  className="opt"
                  aria-pressed={exam.ans[exam.cur] === i}
                  onClick={() => pick(i)}
                >
                  <span className="k">{LETRAS[i]}</span>
                  <span>{o}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="nav">
            <button
              type="button"
              disabled={exam.cur === 0}
              onClick={() => go(exam.cur - 1)}
            >
              Anterior
            </button>
            <button
              type="button"
              className="flag"
              aria-pressed={exam.flag[exam.cur]}
              onClick={toggleFlag}
            >
              Marcar para revisar
            </button>
            <span className="sp" />
            <button
              type="button"
              className="dark"
              onClick={() => (last ? setAsking(true) : go(exam.cur + 1))}
            >
              {last ? "Ir a terminar" : "Siguiente"}
            </button>
          </div>

          <div className="map">
            {exam.ids.map((id, i) => (
              <button
                type="button"
                key={id}
                aria-label={`Pregunta ${i + 1}`}
                className={[
                  exam.ans[i] != null && "done",
                  exam.flag[i] && "fl",
                  i === exam.cur && "cur",
                ]
                  .filter(Boolean)
                  .join(" ")}
                onClick={() => go(i)}
              >
                {i + 1}
              </button>
            ))}
          </div>
          <p className="legend">
            Azul: respondida · Línea naranja: marcada para revisar · Teclas 1–4
            para responder, flechas para moverte.
          </p>
        </div>
      </div>

      {asking && (
        <ConfirmDialog
          title="¿Terminar el examen?"
          text={
            (left
              ? `Te faltan ${left} preguntas por responder. `
              : "Respondiste todas las preguntas. ") +
            (flagged ? `Tienes ${flagged} marcadas para revisar.` : "")
          }
          cancel="Seguir respondiendo"
          confirm="Terminar y calificar"
          onCancel={() => setAsking(false)}
          onConfirm={() => onFinish(false)}
        />
      )}
    </section>
  );
}
