---
name: entrevista-plan
description: Antes de un cambio grande o ambiguo en MACRO FIRE (una funcionalidad nueva, un rediseño, integrar un servicio externo), hacer preguntas cortas, una o dos a la vez, hasta que el plan quede claro y sin supuestos grandes. No usar en tareas pequeñas o claras — ahí se actúa con supuestos razonables y se dicen.
---

# Entrevista antes del plan (adaptado de brand-developer, 4 dic 2026)

- Preguntar solo lo que cambia el resultado: para quién es, qué debe lograr, qué ya existe, qué NO quiere, y si hay un límite de tiempo/presupuesto (créditos de IA, costo de Supabase/Vercel).
- Lo que tiene una respuesta razonable no se pregunta: se decide, se dice en una línea, y se sigue.
- Usar `AskUserQuestion` para decisiones reales que solo el usuario puede tomar (no para confirmar obviedades).
- Termina cuando el plan cabe en pocas líneas sin huecos. Entonces se muestra el plan y, si el usuario lo aprueba, se ejecuta.
