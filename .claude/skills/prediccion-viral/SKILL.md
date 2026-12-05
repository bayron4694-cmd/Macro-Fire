---
name: prediccion-viral
description: Filtro de calidad para cualquier pieza de marketing de MACRO FIRE (copy, post, anuncio) antes de publicarla — gancho, claridad, valor, acción y marca, puntuados manualmente. Usar antes de publicar contenido promocional de la app.
---

# Filtro de contenido (adaptado de brand-developer, 4 dic 2026)

Nota: la herramienta original (`herramientas/viral/validador.py`) no se copió a este repo porque el escaneo de seguridad (NVIDIA SkillSpector) la marcó en riesgo MEDIO con hallazgos de "chaining abuse" y lectura de otras habilidades instaladas — no se instala sin corregir esos hallazgos y sin aprobación explícita. Esta versión es el mismo criterio aplicado a mano.

## Cinco zonas a puntuar (1-5 cada una)
- **Gancho:** la primera línea, con tensión, en ≤10 palabras.
- **Claridad:** frases ≤14 palabras, sin sonar a IA (ver `humanizar-texto`).
- **Valor:** un número, un paso o un dato verificable (ver `historia-ciencia` si es de nutrición).
- **Acción:** una CTA clara y acorde al rol de la pieza (ver `plato-fire`).
- **Marca:** coherente con el tono y colores reales de la app (ver `diseno-sin-ia`).

## Regla de decisión
- Promedio alto y sin ceros → publicar.
- Alguna zona débil → corregir esa zona específicamente antes de publicar.
- Nunca publicar una cifra de usuarios, resultados o testimonios que no se puedan verificar.
