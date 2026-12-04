---
name: historia-ciencia
description: Regla obligatoria para CUALQUIER dato de nutrición o ciencia que aparezca en MACRO FIRE — en la app (copys, explicaciones), en prompts de IA, en contenido de marketing, o en respuestas al usuario. Todo dato con fuente verificable, sin promesas médicas. Usar siempre que se mencione un estudio, una cifra de nutrición, un "la ciencia dice", o se redacte contenido educativo sobre alimentación/macros.
---

# Historia-ciencia para una app de nutrición (adaptado de brand-developer, 4 dic 2026)

> **Regla de oro:** solo datos reales, verificables, leídos o citados de una fuente identificable (estudio, base de datos USDA, organismo de salud). Frase sin fuente verificable = se quita o se marca como estimación.

## Dónde aplica dentro de este repo
1. **Prompts de Gemini** (`api/claude.js`, prompts de `generatePlan`/`analyze` en `src/App.jsx`): las instrucciones de cálculo nutricional ya se basan en valores USDA y fórmulas publicadas (Mifflin-St Jeor, ISSN 2017, 7700 kcal/kg de grasa) — mantener esa trazabilidad si se agregan nuevas fórmulas o reglas nutricionales. No inventar factores de conversión o valores calóricos sin respaldo.
2. **Copy educativo en la app o marketing** (ej. explicar qué es el TDEE, por qué se ajustan las metas, por qué confirmar grasas ocultas en IA Foto): cualquier cifra concreta ("las apps de foto subestiman 250-345 kcal") debe venir de una fuente real citable, no de una suposición. Si no hay fuente a mano, usar lenguaje de estimación ("puede subestimar", "en promedio") en vez de una cifra exacta.
3. **Nunca prometer resultados de salud garantizados.** Usar "puede ayudar a", "está pensado para apoyar" — nunca "vas a bajar X kg" o claims médicos. Esto aplica a toda la app: onboarding, plan nutricional generado por IA, marketing.
4. **Límites siempre visibles:** si se presenta un dato (ej. el auto-ajuste de metas, la estimación de un plato por foto), decir explícitamente que es una estimación con reglas, no un diagnóstico médico.

## Checklist antes de publicar/entregar contenido con datos
- [ ] ¿Cada cifra tiene una fuente identificable o está marcada como estimación?
- [ ] ¿Se evitan promesas médicas o de resultado garantizado?
- [ ] ¿Se menciona la limitación relevante (ej. "esto es una estimación, no reemplaza a un nutricionista")?
