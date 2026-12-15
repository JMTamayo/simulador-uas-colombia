import { useCallback, useEffect, useState } from "react";
import { site } from "~/config/site";
import { ExamView } from "~/features/exam/ExamView";
import {
  type Exam,
  finishExam,
  loadExam,
  type Mode,
  recordStats,
  saveExam,
  startExam,
} from "~/features/exam/exam";
import { HomeView } from "~/features/home/HomeView";
import { ResultsView } from "~/features/results/ResultsView";

export function meta() {
  return [
    { title: site.name },
    { name: "description", content: site.description },
  ];
}

/**
 * Una sola página con tres vistas: inicio, examen y resultados. El examen se
 * guarda en el navegador para poder continuarlo o ver su resultado al volver.
 */
export default function Simulador() {
  const [exam, setExam] = useState<Exam | null>(null);
  // Examen guardado sin terminar; el inicio ofrece continuarlo.
  const [pending, setPending] = useState<Exam | null>(null);

  // localStorage solo existe en el navegador: se lee después de montar.
  useEffect(() => {
    const saved = loadExam();
    if (!saved) return;
    if (saved.done) setExam(saved);
    else if (!saved.end || saved.end > Date.now()) setPending(saved);
  }, []);

  const update = useCallback((next: Exam | null) => {
    setExam(next);
    saveExam(next);
  }, []);

  const start = (mode: Mode, tema = "") => {
    setPending(null);
    update(startExam(mode, tema));
    window.scrollTo({ top: 0 });
  };

  const finish = useCallback((timeout: boolean) => {
    setExam((cur) => {
      if (!cur || cur.done) return cur;
      const done = finishExam(cur, timeout);
      recordStats(done);
      saveExam(done);
      return done;
    });
    window.scrollTo({ top: 0 });
  }, []);

  if (!exam) {
    return (
      <HomeView
        pending={pending}
        onStart={start}
        onResume={() => {
          setExam(pending);
          setPending(null);
        }}
      />
    );
  }

  if (exam.done) {
    return (
      <ResultsView
        exam={exam}
        onAgain={() => start(exam.mode, exam.tema)}
        onHome={() => update(null)}
      />
    );
  }

  return <ExamView exam={exam} onChange={update} onFinish={finish} />;
}
