import banco from "~/data/banco.json";

/** Una pregunta del banco, tal como la deja scripts/extraer_banco.py. */
export type Pregunta = {
  id: string;
  tema: string;
  n: number;
  pregunta: string;
  opciones: string[];
  /** Índice de la opción correcta dentro de `opciones`. */
  correcta: number;
  /** Norma o documento que el PDF cita como sustento. Puede venir vacío. */
  fuente: string;
};

export const BANK = banco as Pregunta[];
export const byId: Record<string, Pregunta> = Object.fromEntries(
  BANK.map((q) => [q.id, q]),
);
export const TEMAS = [...new Set(BANK.map((q) => q.tema))];

/** Porcentaje de referencia para aprobar. */
export const PASS = 75;
export const SIMULACRO = { preguntas: 50, minutos: 45 };

export type Mode = "sim" | "all";

export type Exam = {
  mode: Mode;
  /** Tema elegido en una práctica por tema; vacío en el resto. */
  tema: string;
  ids: string[];
  ans: (number | null)[];
  flag: boolean[];
  cur: number;
  start: number;
  /** Momento en que se acaba el tiempo, o null si no hay límite. */
  end: number | null;
  dur: number | null;
  done: boolean;
  fin?: number;
  timeout?: boolean;
};

export function shuffle<T>(list: T[]): T[] {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Milisegundos como m:ss o h:mm:ss. */
export function fmt(ms: number): string {
  const s = Math.max(0, Math.ceil(ms / 1000));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const x = String(s % 60).padStart(2, "0");
  return h ? `${h}:${String(m).padStart(2, "0")}:${x}` : `${m}:${x}`;
}

/**
 * Separa los enunciados numerados ("1-Visual. 2-Marítima.") del texto de la
 * pregunta, para mostrarlos como lista.
 */
export function split(q: Pregunta): { text: string; stmts: string[] } {
  const parts = q.pregunta.split(/\s(?=\d{1,2}\s?-\s?\S)/);
  return parts.length > 2
    ? { text: parts[0], stmts: parts.slice(1) }
    : { text: q.pregunta, stmts: [] };
}

export function startExam(mode: Mode, tema = ""): Exam {
  const pool = tema ? BANK.filter((q) => q.tema === tema) : BANK;
  const ids = shuffle(pool)
    .slice(0, mode === "sim" ? SIMULACRO.preguntas : pool.length)
    .map((q) => q.id);
  const dur = mode === "sim" ? SIMULACRO.minutos * 60000 : null;
  const now = Date.now();
  return {
    mode,
    tema,
    ids,
    ans: ids.map(() => null),
    flag: ids.map(() => false),
    cur: 0,
    start: now,
    end: dur ? now + dur : null,
    dur,
    done: false,
  };
}

export function finishExam(exam: Exam, timeout: boolean): Exam {
  const now = Date.now();
  return {
    ...exam,
    done: true,
    fin: exam.end ? Math.min(now, exam.end) : now,
    timeout,
  };
}

export type Grade = {
  ok: number;
  blank: number;
  total: number;
  pct: number;
  pass: boolean;
  porTema: { tema: string; ok: number; total: number }[];
};

export function grade(exam: Exam): Grade {
  const qs = exam.ids.map((id) => byId[id]);
  const right = (i: number) => exam.ans[i] === qs[i].correcta;
  const ok = qs.filter((_, i) => right(i)).length;
  const pct = Math.round((ok / qs.length) * 1000) / 10;
  const temas = [...new Set(qs.map((q) => q.tema))];
  return {
    ok,
    blank: exam.ans.filter((a) => a == null).length,
    total: qs.length,
    pct,
    pass: pct >= PASS,
    porTema: temas.map((tema) => {
      const idx = qs.flatMap((q, i) => (q.tema === tema ? [i] : []));
      return { tema, ok: idx.filter(right).length, total: idx.length };
    }),
  };
}

/* Guardado en el navegador: el examen en curso y lo acertado por pregunta. */

const EXAM_KEY = "uas-sim-v1";
const STATS_KEY = "uas-sim-stats-v1";

/** Última respuesta por pregunta: 1 si fue correcta, 0 si no. */
export type Stats = Record<string, 0 | 1>;

function read<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

function write(key: string, value: unknown) {
  try {
    if (value == null) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Sin almacenamiento (modo privado, cuota llena): el simulador sigue sirviendo.
  }
}

export function loadExam(): Exam | null {
  const e = read<Exam>(EXAM_KEY);
  // Descarta exámenes guardados con preguntas que ya no existen en el banco.
  return e?.ids?.every((id) => id in byId) ? e : null;
}

export const saveExam = (exam: Exam | null) => write(EXAM_KEY, exam);

export const loadStats = (): Stats => read<Stats>(STATS_KEY) ?? {};

export function recordStats(exam: Exam) {
  const st = loadStats();
  exam.ids.forEach((id, i) => {
    const a = exam.ans[i];
    if (a != null) st[id] = a === byId[id].correcta ? 1 : 0;
  });
  write(STATS_KEY, st);
}
