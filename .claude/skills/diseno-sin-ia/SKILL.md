---
name: diseno-sin-ia
description: Revisar y corregir cualquier interfaz, PDF o pieza visual de MACRO FIRE para que se vea profesional y hecha a mano, sin "cara de IA" (degradados genéricos, emojis de relleno, todo centrado, textos de plantilla). Usar antes de entregar cualquier cambio de UI o documento.
---

# Diseño sin cara de IA (adaptado de brand-developer, 4 dic 2026)

## Lista de revisión
1. **Marca, no plantilla:** usar el tema real de la app (`T` en `src/App.jsx`): fondo `#FAFAF8`, superficie `#FFFFFF`, texto `#0D0D0D`, verde `#2E6B4F` (proteína/éxito), ámbar `#7A5C1E` (carbos), rojo `#7A3030` (grasas/error). Nada de morados ni degradados genéricos ajenos a esta paleta.
2. **Tipografía con jerarquía:** 'Syne' para títulos/números grandes, 'DM Sans' para el resto. Nada de mayúsculas en párrafos largos.
3. **Espaciado con ritmo:** seguir los `border-radius` y paddings ya usados en los átomos (`Card`, `Inp`, `BtnPrimary`) en vez de inventar nuevos valores sueltos.
4. **Sin relleno:** nada de frases como "Descubre el poder de tus macros" o "Transforma tu cuerpo"; usar `humanizar-texto`. Nada de datos o estadísticas inventadas.
5. **Contraste legible** y **celular primero**: la app es mobile-first (max-width 540px); revisar a ~390px de ancho antes de dar por terminado.
6. **Una acción principal por pantalla/tarjeta**, clara (ej. "+ Agregar", "Generar mi plan").
7. Revisar mirando el resultado real en navegador (screenshot), no solo el JSX.
