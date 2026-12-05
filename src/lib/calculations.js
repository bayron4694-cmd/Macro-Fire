// Lógica numérica pura de la app (sin React, sin Supabase) — fácil de probar.
// Mifflin-St Jeor + recomendaciones de proteína/carbos/grasa estilo ISSN 2017.

export const GOAL_PRESETS = {
  "Pérdida de Grasa":  { protGkg:2.2, carbGkg:3.0, fatGkg:0.8, calFixed:-300, protRange:"2.0–2.4 g/kg", carbRange:"2–4 g/kg", fatRange:"0.6–1 g/kg", dist:"Prot ~35% · Carbs ~30% · Grasas ~20%", note:"Déficit de 300 kcal. Alta proteína preserva la masa muscular." },
  "Mantenimiento":     { protGkg:1.8, carbGkg:4.0, fatGkg:1.0, calFixed:0,    protRange:"1.6–2.0 g/kg", carbRange:"3–5 g/kg", fatRange:"0.8–1.2 g/kg", dist:"Prot ~25% · Carbs ~45% · Grasas ~25%", note:"Calorías de mantenimiento. Ideal para recomposición corporal." },
  "Ganancia Muscular": { protGkg:1.9, carbGkg:5.5, fatGkg:1.0, calFixed:300,  protRange:"1.6–2.2 g/kg", carbRange:"4–7 g/kg", fatRange:"0.8–1.2 g/kg", dist:"Prot ~22% · Carbs ~50% · Grasas ~20%", note:"Superávit de 300 kcal. Favorece la hipertrofia muscular." },
  "Rendimiento":       { protGkg:2.0, carbGkg:5.0, fatGkg:0.9, calFixed:300,  protRange:"1.8–2.2 g/kg", carbRange:"4–6 g/kg", fatRange:"0.8–1 g/kg", dist:"Prot ~22% · Carbs ~52% · Grasas ~18%", note:"Superávit de 300 kcal. Prioriza glucógeno para rendimiento." },
}

export const ACTIVITY_MULTIPLIERS = { sedentario:1.2, ligero:1.375, moderado:1.55, activo:1.725, 'muy activo':1.9 }

// Micronutrientes por 100g (valores de referencia estilo USDA) para los alimentos
// donde ese nutriente es notable. Cobertura parcial a propósito: mejor mostrar
// datos reales para una parte del registro que inventar cifras para todo FOOD_DB
// (ver habilidad historia-ciencia — nada de cifras sin respaldo).
export const MICRONUTRIENT_DB = {
  // Hierro (mg/100g)
  "hígado de res":        { iron:6.5 },
  "res magra":             { iron:2.6 },
  "bistec de res":         { iron:2.6 },
  "carne molida 90%":      { iron:2.6 },
  "carne molida 80%":      { iron:2.2 },
  "carne molida 95%":      { iron:2.6 },
  "lentejas cocidas":      { iron:3.3, potassium:369 },
  "lentejas rojas cocidas":{ iron:3.3, potassium:369 },
  "frijoles negros":       { iron:2.1, potassium:355 },
  "frijoles rojos":        { iron:2.9, potassium:403 },
  "frijoles blancos":      { iron:3.7, potassium:561 },
  "frijoles pintos cocidos":{ iron:2.1, potassium:436 },
  "garbanzos cocidos":     { iron:2.9, potassium:291 },
  "espinaca":              { iron:2.7, calcium:99, potassium:558, vitaminC:28 },
  "tofu":                  { iron:5.4, calcium:350 },
  "semillas de calabaza":  { iron:8.8 },
  "quinoa cocida":         { iron:1.5, potassium:172 },
  "avena":                 { iron:4.7 },
  "avena cruda":           { iron:4.7 },
  "pavo molido":           { iron:1.4 },
  "sardinas en agua":      { iron:2.9, calcium:382 },

  // Calcio (mg/100g)
  "leche descremada":      { calcium:122 },
  "leche entera":          { calcium:113 },
  "yogur griego 0%":       { calcium:110 },
  "yogur griego":          { calcium:100 },
  "yogur natural":         { calcium:121, potassium:155 },
  "queso mozzarella":      { calcium:505 },
  "queso panela":          { calcium:600 },
  "queso fresco":          { calcium:400 },
  "queso cottage":         { calcium:83 },
  "queso crema":           { calcium:98 },
  "queso parmesano":       { calcium:1184, sodium:1529 },
  "queso ricotta":         { calcium:207 },
  "kéfir":                 { calcium:120 },
  "skyr":                  { calcium:130 },
  "almendras":             { calcium:269, potassium:733 },
  "semillas de chía":      { calcium:631, iron:7.7 },
  "brócoli":               { calcium:47, vitaminC:89, potassium:316 },
  "kale":                  { calcium:150, vitaminC:120, potassium:491 },
  "edamame":               { calcium:63, iron:2.3, potassium:436 },

  // Vitamina C (mg/100g)
  "naranja":               { vitaminC:53, potassium:181 },
  "piña":                  { vitaminC:48 },
  "papaya":                { vitaminC:61, potassium:182 },
  "fresas":                { vitaminC:59, potassium:153 },
  "guayaba":               { vitaminC:228, potassium:417 },
  "kiwi":                  { vitaminC:93, potassium:312 },
  "limón":                 { vitaminC:53 },
  "pimentón rojo":         { vitaminC:128, potassium:211 },
  "tomate":                { vitaminC:14, potassium:237 },
  "mango":                 { vitaminC:36, potassium:168 },
  "maracuyá":              { vitaminC:30, potassium:348 },

  // Potasio (mg/100g)
  "plátano maduro":        { potassium:358 },
  "banano":                { potassium:358 },
  "papa cocida":           { potassium:379 },
  "batata cocida":         { potassium:337 },
  "aguacate":              { potassium:485 },
  "salmón":                { potassium:363 },
  "champiñones":           { potassium:318 },
  "acelga":                { potassium:379, iron:1.8, calcium:51 },

  // Sodio (mg/100g) — para alimentos altos en sodio, referencia de cautela
  "chorizo":               { sodium:1235 },
  "tocino":                { sodium:1717 },
  "jamón de pavo":         { sodium:1100 },
  "jamón serrano":         { sodium:1750 },
  "atún en aceite":        { sodium:370 },
  "mayonesa":              { sodium:635 },
}

// Valores de referencia diaria genéricos (adulto promedio, uso orientativo —
// no reemplaza una recomendación personalizada de un profesional de salud).
export const MICRONUTRIENT_RDA = { iron:18, calcium:1000, vitaminC:90, potassium:3500, sodium:2300 }

export const computeMicronutrientTotals = (meals) => {
  const totals = { iron:0, calcium:0, vitaminC:0, potassium:0, sodium:0 }
  let coveredCount = 0
  for (const m of meals||[]) {
    const data = MICRONUTRIENT_DB[(m.name||'').toLowerCase().trim()]
    if (!data) continue
    coveredCount++
    const r = (m.grams||100) / 100
    for (const k of Object.keys(totals)) totals[k] += (data[k]||0) * r
  }
  for (const k of Object.keys(totals)) totals[k] = Math.round(totals[k]*10)/10
  return { ...totals, coveredCount, totalCount: (meals||[]).length }
}

// BMR (Mifflin-St Jeor) -> TDEE -> meta calórica y macros según el objetivo.
export const computeMacroPlan = ({ weight, height, age, sex, activityMultiplier, goal }) => {
  const w = +weight, h = +height, a = +age
  const bmr = sex === 'male' ? 10*w + 6.25*h - 5*a + 5 : 10*w + 6.25*h - 5*a - 161
  const tdee = Math.round(bmr * (activityMultiplier || 1.55))
  const p = GOAL_PRESETS[goal] || GOAL_PRESETS['Mantenimiento']
  return {
    target_cal: tdee + p.calFixed,
    prot: Math.round(w * p.protGkg),
    carbs: Math.round(w * p.carbGkg),
    fat: Math.round(w * p.fatGkg),
    cal_fixed: p.calFixed,
    tdee,
    bmr: Math.round(bmr),
    water: Math.round(w * 35),
    dist: p.dist, note: p.note,
    prot_range: p.protRange, carb_range: p.carbRange, fat_range: p.fatRange,
  }
}

// Re-estima el TDEE real a partir de peso real vs. calorías comidas
// (mismo principio que MacroFactor/RP Diet): 1kg de grasa ≈ 7700 kcal.
export const KCAL_PER_KG = 7700

export const computeAdaptiveSuggestion = (weightLog, mealHistory, goals) => {
  if (!goals || !weightLog || weightLog.length < 2) return null
  const sorted = [...weightLog].sort((a,b)=> new Date(a.created_at) - new Date(b.created_at))
  const newest = sorted[sorted.length-1]
  const newestTime = new Date(newest.created_at).getTime()
  const oldest = [...sorted].reverse().find(e => {
    const days = (newestTime - new Date(e.created_at).getTime()) / 86400000
    return days >= 5 && days <= 14
  })
  if (!oldest) return null
  const days = (newestTime - new Date(oldest.created_at).getTime()) / 86400000
  const weightChangeKg = newest.weight - oldest.weight

  const byDate = {}
  for (const m of mealHistory||[]) byDate[m.date] = (byDate[m.date]||0) + (m.cal||0)
  const loggedDays = Object.keys(byDate)
  if (loggedDays.length < 4) return null

  const avgDailyCal = loggedDays.reduce((s,d)=>s+byDate[d],0) / loggedDays.length
  const estimatedTDEE = avgDailyCal - (weightChangeKg * KCAL_PER_KG / days)
  const newTargetCal = Math.round(estimatedTDEE + (goals.cal_fixed||0))
  if (!isFinite(newTargetCal) || Math.abs(newTargetCal - goals.target_cal) < 80) return null

  const newCarbs = Math.max(0, Math.round((newTargetCal - goals.prot*4 - goals.fat*9) / 4))
  return {
    newTargetCal, newCarbs,
    estimatedTDEE: Math.round(estimatedTDEE),
    currentTargetCal: goals.target_cal,
    loggedDays: loggedDays.length,
    days: Math.round(days),
    weightChangeKg: Math.round(weightChangeKg*10)/10,
    direction: newTargetCal < goals.target_cal ? 'down' : 'up',
  }
}

// Racha de días seguidos con al menos una comida registrada, con período de
// gracia para "hoy" (no cuenta como rota hasta que el día termine), más el
// récord histórico dentro de la ventana [from, now].
export const computeStreak = (loggedDaysArr, from, now = new Date()) => {
  const fmt = (d) => d.toISOString().split('T')[0]
  const loggedDays = new Set(loggedDaysArr)
  let current = 0
  const cursor = new Date(now)
  if (!loggedDays.has(fmt(cursor))) cursor.setDate(cursor.getDate() - 1)
  while (loggedDays.has(fmt(cursor))) { current++; cursor.setDate(cursor.getDate() - 1) }

  let best = 0, run = 0
  for (const d = new Date(from); d <= now; d.setDate(d.getDate() + 1)) {
    if (loggedDays.has(fmt(d))) { run++; best = Math.max(best, run) } else run = 0
  }
  return { current, best: Math.max(best, current) }
}
