"""Revisor del Plato FIRE (pilar permanente de la estrategia, decisión de Bayron 1–2 dic 2026).
Lee la tabla «Comparación por formato» de contenido/metricas.md (publicadas + programadas, con su «Rol (plato)»)
y revisa las últimas 12 piezas: 4 enseñan · 3 confianza · 3 entretienen · 2 venden (equivale a 3·3·2·2 de cada 10).
También avisa si hay dos ventas seguidas, una venta sin confianza antes, o palabras de venta en copys que no venden.
Uso: python3 herramientas/plato_check.py"""
import re, glob, os
os.chdir(os.path.join(os.path.dirname(__file__), ".."))

META = {"enseña": 4, "confianza": 3, "entretiene": 3, "vende": 2}
PROHIBIDAS = r"\b(promo|promoción|compra ya|oferta|últimos cupos|descuento)\b"

filas = []
for l in open("contenido/metricas.md"):
    m = re.match(r"\|\s*(\d{4}-\d{2}-\d{2})\s*\|\s*(\w+)\s*\|\s*([a-zñáéíóú]+)\s*\|[^|]*\|\s*([^|]+)\|", l)
    if m:
        filas.append((m.group(1), m.group(2), m.group(3), m.group(4).strip()))
filas.sort()
ult = filas[-12:]
cuenta = {k: 0 for k in META}
for _, _, rol, _ in ult:
    cuenta[rol] = cuenta.get(rol, 0) + 1

print(f"PLATO FIRE · últimas {len(ult)} piezas (publicadas + programadas)")
for k, meta in META.items():
    marca = "OK" if abs(cuenta.get(k, 0) - meta * len(ult) / 12) <= 1 else "REVISAR"
    print(f"  {k:<11} {cuenta.get(k, 0):>2} / meta {meta * len(ult) / 12:.0f}   {marca}")

alertas = []
for i in range(1, len(ult)):
    if ult[i][2] == "vende" and ult[i - 1][2] == "vende":
        alertas.append(f"Dos ventas seguidas: {ult[i - 1][3]} → {ult[i][3]}")
    if ult[i][2] == "vende" and "confianza" not in [r for _, _, r, _ in ult[max(0, i - 3):i]]:
        alertas.append(f"Venta sin pieza de confianza en las 3 anteriores: {ult[i][3]} ({ult[i][0]})")
if cuenta.get("vende", 0) > META["vende"] * len(ult) / 12 + 0.5:
    alertas.append("Demasiado «postre»: hay más ventas de las que toca.")

# Palabras de venta en copys de piezas que no venden
for f in sorted(glob.glob("contenido/copys/*.md")):
    t = open(f).read().lower()
    if re.search(PROHIBIDAS, t) and "vende" not in t[:400]:
        alertas.append(f"Palabras de venta en un copy que no vende: {f}")

print("\nALERTAS:" if alertas else "\nSin alertas: el plato está equilibrado.")
for a in alertas:
    print("  ⚠", a)
