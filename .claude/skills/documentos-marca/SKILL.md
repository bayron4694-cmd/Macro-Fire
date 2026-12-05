---
name: documentos-marca
description: Estilo para documentos/PDF de MACRO FIRE (el plan nutricional exportable, futuras guías o acuerdos). Usar al tocar la función downloadPdf() en src/App.jsx o al crear cualquier documento nuevo de la app.
---

# Documentos de marca (adaptado de brand-developer, 4 dic 2026)

MACRO FIRE ya genera su documento principal en `downloadPdf()` (`src/App.jsx`): el plan nutricional semanal, en HTML con los colores reales de la app (verde `#2E6B4F`, ámbar `#7A5C1E`, rojo `#7A3030`), convertible a PDF desde el navegador (botón "Guardar PDF").

## Estilo a mantener
- Tipografía: la misma familia usada en la app ('DM Sans'/'Syne'), no una serif ajena.
- Una sola acción clara por documento (guardar/imprimir).
- Datos reales del usuario y del plan generado — nunca cifras de ejemplo que parezcan reales.
- Pie con aviso de que el plan es una estimación (ver `historia-ciencia`), no reemplazo de un profesional de salud.

## Si se agrega un documento nuevo (ej. reporte de progreso, ficha de usuario)
1. Reusar el patrón de `downloadPdf()`: HTML inline con estilos embebidos → Blob → descarga, sin dependencias nuevas de generación de PDF salvo que sea estrictamente necesario.
2. Pasar por `diseno-sin-ia` antes de dar por terminado.
3. Revisar en celular (390px) y en el formato final (PDF/impresión) antes de entregar.
