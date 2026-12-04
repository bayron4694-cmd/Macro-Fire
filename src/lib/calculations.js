// Lógica numérica pura de la app (sin React, sin Supabase) — fácil de probar.
// Mifflin-St Jeor + recomendaciones de proteína/carbos/grasa estilo ISSN 2017.

export const GOAL_PRESETS = {
  "Pérdida de Grasa":  { protGkg:2.2, carbGkg:3.0, fatGkg:0.8, calFixed:-300, protRange:"2.0–2.4 g/kg", carbRange:"2–4 g/kg", fatRange:"0.6–1 g/kg", dist:"Prot ~35% · Carbs ~30% · Grasas ~20%", note:"Déficit de 300 kcal. Alta proteína preserva la masa muscular." },
  "Mantenimiento":     { protGkg:1.8, carbGkg:4.0, fatGkg:1.0, calFixed:0,    protRange:"1.6–2.0 g/kg", carbRange:"3–5 g/kg", fatRange:"0.8–1.2 g/kg", dist:"Prot ~25% · Carbs ~45% · Grasas ~25%", note:"Calorías de mantenimiento. Ideal para recomposición corporal." },
  "Ganancia Muscular": { protGkg:1.9, carbGkg:5.5, fatGkg:1.0, calFixed:300,  protRange:"1.6–2.2 g/kg", carbRange:"4–7 g/kg", fatRange:"0.8–1.2 g/kg", dist:"Prot ~22% · Carbs ~50% · Grasas ~20%", note:"Superávit de 300 kcal. Favorece la hipertrofia muscular." },
  "Rendimiento":       { protGkg:2.0, carbGkg:5.0, fatGkg:0.9, calFixed:300,  protRange:"1.8–2.2 g/kg", carbRange:"4–6 g/kg", fatRange:"0.8–1 g/kg", dist:"Prot ~22% · Carbs ~52% · Grasas ~18%", note:"Superávit de 300 kcal. Prioriza glucógeno para rendimiento." },
}

export const ACTIVITY_MULTIPLIERS = { sedentario:1.2, ligero:1.375, moderado:1.55, activo:1.725, 'muy activo':1.9 }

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
