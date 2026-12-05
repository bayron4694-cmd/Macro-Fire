#!/usr/bin/env bash
# Revisa si una habilidad o plugin de terceros es seguro ANTES de instalarlo (NVIDIA SkillSpector, análisis estático).
# Uso: herramientas/seguridad/escanear_habilidad.sh <repo-git|carpeta|zip>
# Regla de Bayron (4 dic 2026): solo se instala si sale SAFE o riesgo LOW, y con su aprobación.
# CRITICAL/HIGH o DO_NOT_INSTALL → no se instala; se crea una versión propia con la idea.
set -e
command -v skillspector >/dev/null || pip install -q skillspector
OUT=$(mktemp --suffix=.json)
skillspector scan "$1" --no-llm --format json --output "$OUT" >/dev/null 2>&1 || true
python3 - "$OUT" <<'P'
import json,sys,collections
d=json.load(open(sys.argv[1]))
ra=d.get("risk_assessment") or {"severity":d.get("risk_severity"),"recommendation":d.get("risk_recommendation"),"score":d.get("max_risk_score")}
iss=d.get("issues",[])
print(f"Riesgo {ra.get('severity')} · puntaje {ra.get('score')} · recomendación {ra.get('recommendation')}")
print("Hallazgos:",dict(collections.Counter(x.get('severity') for x in iss)))
ok=ra.get("recommendation") in ("SAFE",) or ra.get("severity") in ("LOW","NONE")
print("✅ Se puede instalar (con aprobación de Bayron)" if ok else "⛔ NO instalar: crear versión propia con la idea")
P
