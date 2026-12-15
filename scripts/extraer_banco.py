"""Extrae el banco de preguntas del PDF de la Aerocivil a JSON.

Uso:
    python3 -I scripts/extraer_banco.py "PILOTO UAS V3.pdf" app/data/banco.json

Necesita `pdftotext` (poppler). En macOS: `brew install poppler`.

El PDF marca la respuesta correcta con una "x" delante de la opción. El script
lee el texto con el diseño de página (`pdftotext -layout`), parte el documento
por temas usando los títulos "NOMBRE DEL TEMA (N preguntas)", y en cada tema
busca las preguntas por su número consecutivo. Al final valida que cada
pregunta tenga entre 2 y 4 opciones y exactamente una correcta; si algo no
cuadra, lo imprime y termina con error para revisarlo a mano.
"""

import json
import re
import subprocess
import sys

if len(sys.argv) != 3:
    sys.exit(__doc__)

text = subprocess.run(
    ["pdftotext", "-layout", sys.argv[1], "-"],
    check=True,
    capture_output=True,
    text=True,
).stdout
lines = text.split("\n")

# drop page-break form feeds
lines = [l.replace("\f", "") for l in lines]

SEC_RE = re.compile(r"^\s{10,}([A-ZÁÉÍÓÚÑ0-9 ,]{3,}?)\s*\((\d+)(?: preguntas)?\)\s*$")
NUM_RE = re.compile(r"^\s{0,4}(\d{1,3})(?:\s+(\S.*))?$")
OPT_RE = re.compile(r"^\s*(?:([xX])\s+)?(\S.*)$")

secs = []
for i, l in enumerate(lines):
    m = SEC_RE.match(l)
    if m:
        secs.append((i, m.group(1).strip(), int(m.group(2))))

TITLES = {
    "DERECHO AÉREO Y REGULACIONES AERONÁUTICAS": "Derecho aéreo y regulaciones",
    "RAC": "RAC 100",
    "AERODINÁMICA BÁSICA": "Aerodinámica básica",
    "METEOROLOGÍA AERONÁUTICA": "Meteorología aeronáutica",
    "NAVEGACIÓN AÉREA": "Navegación aérea",
    "COMUNICACIONES AERONAÚTICAS": "Comunicaciones aeronáuticas",
    "FACTORES HUMANOS Y ACTUACIÓN HUMANA": "Factores humanos",
    "SISTEMA DE GESTIÓN DE LA SEGURIDAD OPERACIONAL": "Gestión de la seguridad operacional (SMS)",
    "CONOCIMIENTOS GENERALES DE LAS UA": "Conocimientos generales de las UA",
    "PLANIFICACIÓN DE VUELO": "Planificación de vuelo",
}

def is_resp(l):
    return l.strip().lower().startswith("respuesta")

out, problems = [], []
for si, (start, name, count) in enumerate(secs):
    end = secs[si + 1][0] if si + 1 < len(secs) else len(lines)
    block = lines[start + 1:end]
    # locate number markers in order
    marks, nxt = [], 1
    for j, l in enumerate(block):
        m = NUM_RE.match(l)
        if m and int(m.group(1)) == nxt:
            marks.append(j); nxt += 1
    if len(marks) != count:
        problems.append(f"{name}: found {len(marks)} of {count} numbers")
    for k, j in enumerate(marks):
        stop = marks[k + 1] if k + 1 < len(marks) else len(block)
        # if next marker's text begins on preceding lines (number-only line), pull stop back
        if k + 1 < len(marks) and NUM_RE.match(block[marks[k + 1]]).group(2) is None:
            s = marks[k + 1] - 1
            while s > j and len(block[s].strip()) > 90 and not OPT_RE.match(block[s]).group(1) and not is_resp(block[s]):
                s -= 1
            stop = s + 1
        seg = block[j:stop]
        # question text: lines before marker (if number-only) + marker text + following until blank
        q = []
        m = NUM_RE.match(block[j])
        if m.group(2) is None:
            s = j - 1
            pre = []
            while s >= 0 and len(block[s].strip()) > 90 and not OPT_RE.match(block[s]).group(1) and not is_resp(block[s]):
                pre.insert(0, block[s].strip()); s -= 1
            q += pre
        else:
            q.append(m.group(2).strip())
        p = 1
        while p < len(seg) and seg[p].strip():
            q.append(seg[p].strip()); p += 1
        # everything after question text up to Respuesta
        raw = []
        while p < len(seg) and not is_resp(seg[p]):
            if seg[p].strip():
                raw.append(seg[p])
            p += 1
        opts, pend = [], False
        STMT = re.compile(r"^\s*\d{1,2}\s*-\s*\S")
        def incomplete(t):
            return len(t) > 100 and not t.rstrip().endswith((".", "?", ")"))
        for l in raw:
            st = l.strip()
            if STMT.match(l) and not opts:
                q.append(st); continue
            if st in ("x", "X"):
                if opts and incomplete(opts[-1][0]):
                    opts[-1][1] = True
                else:
                    pend = True
                continue
            mo = OPT_RE.match(l)
            x = bool(mo.group(1)) or pend
            pend = False
            txt = mo.group(2).strip()
            if opts and incomplete(opts[-1][0]):
                opts[-1][0] += " " + txt
                opts[-1][1] = opts[-1][1] or x
            else:
                opts.append([txt, x])
        qtext = " ".join(q)
        nx = sum(1 for o in opts if o[1])
        rest = [l.strip() for l in seg[p:] if l.strip()]
        ref = " ".join(rest)
        ref = re.sub(r"^Respuesta:?\s*", "", ref)
        item = {
            "id": f"{si+1}-{k+1}",
            "tema": TITLES.get(name, name),
            "n": k + 1,
            "pregunta": qtext,
            "opciones": [o[0] for o in opts],
            "correcta": next((i for i, o in enumerate(opts) if o[1]), -1),
            "fuente": ref[:400],
        }
        if nx != 1 or not (2 <= len(opts) <= 4) or not qtext:
            problems.append(f"{item['id']} opts={len(opts)} x={nx} :: {qtext[:70]} :: {opts}")
        out.append(item)


# Comentarios de revisión que quedaron dentro de enunciados del PDF.
COMENTARIOS = [
    "está respuesta parece textual, pero considero que es más una abstracción "
    "del concepto desde la norma mencionada; Cambiar redaccion a selección multible ",
]
for item in out:
    for c in COMENTARIOS:
        item["pregunta"] = item["pregunta"].replace(c, "")

with open(sys.argv[2], "w", encoding="utf-8") as f:
    f.write("[\n" + ",\n".join(json.dumps(q, ensure_ascii=False) for q in out) + "\n]\n")

print(f"{len(secs)} temas, {len(out)} preguntas -> {sys.argv[2]}")
if problems:
    print("\n".join(problems))
    sys.exit(1)
