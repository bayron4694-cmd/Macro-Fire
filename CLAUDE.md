# MACRO FIRE

App de nutrición (React + Vite + Supabase + Vercel Edge Functions + Gemini API). Registro de comidas, calculadora de macros (Mifflin-St Jeor), análisis de comida por foto con IA, generación de plan nutricional semanal con IA, auto-ajuste de metas, racha de registro, escáner de código de barras (OpenFoodFacts).

- Frontend: `src/App.jsx` (componente único, sin router).
- Backend: `api/claude.js` (Edge Function que llama a Gemini).
- Datos: `src/lib/supabase.js` + `supabase/init.sql`.
- Desarrollo en la rama `claude/macro-fire-development-fzsgvd`; merge a `main` solo con confirmación explícita del usuario en la conversación (nunca asumir aprobación de un mensaje anterior o de otra sesión).

## Reglas del núcleo (adaptadas de brand-developer, 4 dic 2026)

1. **Datos verificables.** Ningún dato de nutrición, cifra de precisión, o estadística se inventa — ver la habilidad `historia-ciencia`. Si no hay fuente a mano, se marca como estimación.
2. **Nada de claves ni secretos en el chat.** `GEMINI_API_KEY`, `VITE_SUPABASE_ANON_KEY`, etc. se manejan como variables de entorno en Vercel/Supabase, nunca se pegan ni se piden completas en la conversación.
3. **Decisiones con fecha.** Cambios de arquitectura o de producto no triviales (ej. cambiar de 5 llamadas a 2 por límite de rate-limit, desactivar "thinking" de Gemini) se explican con su razón en el commit; si se vuelve recurrente, considerar un `decisiones.md` en la raíz.
4. **Seguridad de habilidades/herramientas de terceros.** Ninguna habilidad, plugin o script de un repositorio externo se copia o instala sin escanearlo antes con NVIDIA SkillSpector (`.claude/herramientas/seguridad/escanear_habilidad.sh <carpeta>`) y sin aprobación explícita del usuario. Solo se instala si sale riesgo SAFE o LOW. CRITICAL/HIGH → no se instala; se escribe una versión propia con la misma idea, adaptada a este repo.
5. **Nunca mezclar promesas médicas con el producto.** Toda comunicación (UI, marketing, plan generado por IA) usa "puede ayudar" en vez de garantías de resultado — ver `historia-ciencia`.

## Habilidades disponibles (`.claude/skills/`)
`control-calidad`, `diseno-sin-ia`, `seo-web`, `precios`, `entrevista-plan`, `humanizar-texto`, `prediccion-viral`, `plato-fire`, `estructura-viral`, `ganchos`, `historia-ciencia`, `documentos-marca` — adaptadas desde `bayron4694-cmd/brand-developer` para esta app de nutrición (no para producción de video/Instagram, que es el caso de uso original).
