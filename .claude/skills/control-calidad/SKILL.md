---
name: control-calidad
description: Proceso de calidad para todo lo que se entrega en MACRO FIRE (código, UI, copys, PDF, prompts de IA). Se planea antes de construir, se verifica visualmente antes de dar por terminado, se mide técnicamente (build, consola, datos reales) en vez de solo "se ve bien", se corrige una cosa por cada falla con un tope de intentos, y cada entrega cierra con un reporte corto. Usar antes de entregar cualquier feature, fix o pieza de contenido.
---

# Control de calidad (adaptado de brand-developer, 4 dic 2026)

Adaptado del núcleo de calidad de Bayron para un producto de software (no video): mismos principios, medidas distintas.

## Las reglas
1. **Plan primero, en voz alta.** Antes de tocar código di en pocas líneas: qué se va a hacer, en qué archivo(s), y qué se considera "listo". Después se sigue sin pedir permiso en cada paso — solo se detiene en los puntos de aprobación reales (merge a main, acciones destructivas, gastar créditos de IA de más).
2. **Lo visual se aprueba antes de dar por hecho.** Para cambios de UI: levantar el dev server y verificar en navegador (screenshot) antes de reportar terminado. Nunca describir un cambio visual que no se vio.
3. **Mediciones antes que opiniones.**
   - `npm run build` debe pasar limpio.
   - Sin errores de consola/React al cargar la pantalla afectada.
   - Si hay lógica numérica (cálculos de macros, TDEE, streak, auto-ajuste), probarla con casos simulados antes de confiar en que "se ve razonable".
4. **Una corrección por cada falla.** Cambiar solo lo que el bug/review señaló; no tocar lo que ya funciona.
5. **Tope de intentos.** Máximo 2 reintentos por problema. Si no se resuelve, se entrega el mejor estado y se dice explícitamente qué quedó pendiente — nunca se sigue intentando en silencio ni se gastan más llamadas de IA sin avisar.
6. **Reporte corto al entregar:** qué se pidió vs. qué se entrega, qué se verificó (build/visual/datos), qué quedó pendiente, y si aplica, 1-3 mejoras concretas para la próxima.
7. **Nada se sube a `main` sin confirmación explícita del usuario en la conversación**, incluso si ya se aprobó un merge similar antes.
