// Tema compartido por toda la app (App.jsx y Auth.jsx). `T` es un objeto mutable:
// cambiamos sus propiedades en sitio (en vez de reasignar la referencia) para que
// todos los componentes que leen `T.xxx` directamente en su render recojan el
// cambio de inmediato con solo forzar un re-render, sin tener que pasar el tema
// por props a cada átomo.

export const LIGHT = {
  bg:"#FAFAF8", surface:"#FFFFFF", border:"#EBEBE6", borderHi:"#D4D4CC",
  text:"#0D0D0D", sub:"#6B6B6B", muted:"#B0B0A8", textInverse:"#FFFFFF",
  prot:"#2E6B4F", protBg:"#EEF5F1",
  carbs:"#7A5C1E", carbsBg:"#F7F1E6",
  fat:"#7A3030",  fatBg:"#F5EDED",
  blue:"#1D4ED8", blueBg:"#EFF6FF",
  ok:"#2E6B4F", okBg:"#EEF5F1",
  warn:"#7A5C1E", warnBg:"#F7F1E6",
  err:"#9B2C2C", errBg:"#FDF0F0",
  sh:"0 1px 3px rgba(0,0,0,0.05), 0 4px 12px rgba(0,0,0,0.04)",
  shSm:"0 1px 2px rgba(0,0,0,0.06)",
}

export const DARK = {
  bg:"#121212", surface:"#1C1C1C", border:"#2E2E2E", borderHi:"#3D3D3D",
  text:"#F2F2ED", sub:"#A8A8A2", muted:"#6E6E68", textInverse:"#121212",
  prot:"#4FAE7F", protBg:"#16271E",
  carbs:"#D9A94A", carbsBg:"#2A2214",
  fat:"#E08080",  fatBg:"#2A1818",
  blue:"#6B9BFF", blueBg:"#15202E",
  ok:"#4FAE7F", okBg:"#16271E",
  warn:"#D9A94A", warnBg:"#2A2214",
  err:"#E07A7A", errBg:"#2A1616",
  sh:"0 1px 3px rgba(0,0,0,0.4), 0 4px 16px rgba(0,0,0,0.35)",
  shSm:"0 1px 2px rgba(0,0,0,0.35)",
}

export const T = { ...LIGHT }

const KEY = 'macrofire:theme'

export const getStoredTheme = () => {
  try {
    const saved = localStorage.getItem(KEY)
    if (saved === 'light' || saved === 'dark') return saved
  } catch {}
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export const applyTheme = (mode) => {
  Object.assign(T, mode === 'dark' ? DARK : LIGHT)
  try { localStorage.setItem(KEY, mode) } catch {}
}

// Aplica el tema guardado de inmediato al cargar el módulo, antes del primer render,
// para evitar un parpadeo del tema equivocado.
applyTheme(getStoredTheme())
