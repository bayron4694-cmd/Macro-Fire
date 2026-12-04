import { describe, it, expect } from 'vitest'
import { computeMacroPlan, computeAdaptiveSuggestion, computeStreak, computeMicronutrientTotals, GOAL_PRESETS, ACTIVITY_MULTIPLIERS, MICRONUTRIENT_DB } from './calculations'

describe('computeMacroPlan', () => {
  it('matches the Mifflin-St Jeor formula for men', () => {
    const r = computeMacroPlan({ weight:80, height:175, age:28, sex:'male', activityMultiplier:1.55, goal:'Mantenimiento' })
    // BMR = 10*80 + 6.25*175 - 5*28 + 5 = 800 + 1093.75 - 140 + 5 = 1758.75
    expect(r.bmr).toBe(1759)
    expect(r.tdee).toBe(Math.round(1758.75 * 1.55))
    expect(r.cal_fixed).toBe(0)
    expect(r.target_cal).toBe(r.tdee)
  })

  it('matches the Mifflin-St Jeor formula for women', () => {
    const r = computeMacroPlan({ weight:65, height:165, age:30, sex:'female', activityMultiplier:1.375, goal:'Mantenimiento' })
    // BMR = 10*65 + 6.25*165 - 5*30 - 161 = 650 + 1031.25 - 150 - 161 = 1370.25
    expect(r.bmr).toBe(1370)
  })

  it('applies the goal preset offset and g/kg macros (gain muscle example)', () => {
    const r = computeMacroPlan({ weight:80, height:175, age:28, sex:'male', activityMultiplier:1.55, goal:'Ganancia Muscular' })
    const preset = GOAL_PRESETS['Ganancia Muscular']
    expect(r.cal_fixed).toBe(300)
    expect(r.target_cal).toBe(r.tdee + 300)
    expect(r.prot).toBe(Math.round(80 * preset.protGkg))
    expect(r.carbs).toBe(Math.round(80 * preset.carbGkg))
    expect(r.fat).toBe(Math.round(80 * preset.fatGkg))
  })

  it('falls back to Mantenimiento for an unknown goal', () => {
    const known = computeMacroPlan({ weight:70, height:170, age:25, sex:'male', activityMultiplier:1.55, goal:'Mantenimiento' })
    const unknown = computeMacroPlan({ weight:70, height:170, age:25, sex:'male', activityMultiplier:1.55, goal:'no-existe' })
    expect(unknown.target_cal).toBe(known.target_cal)
  })

  it('defaults activity multiplier to 1.55 (moderado) when missing', () => {
    const withDefault = computeMacroPlan({ weight:70, height:170, age:25, sex:'male', goal:'Mantenimiento' })
    const explicit = computeMacroPlan({ weight:70, height:170, age:25, sex:'male', activityMultiplier:1.55, goal:'Mantenimiento' })
    expect(withDefault.tdee).toBe(explicit.tdee)
  })

  it('computes water as 35ml per kg', () => {
    const r = computeMacroPlan({ weight:80, height:175, age:28, sex:'male', activityMultiplier:1.55, goal:'Mantenimiento' })
    expect(r.water).toBe(80 * 35)
  })
})

describe('ACTIVITY_MULTIPLIERS', () => {
  it('has all 5 expected activity levels', () => {
    expect(Object.keys(ACTIVITY_MULTIPLIERS).sort()).toEqual(
      ['activo', 'ligero', 'moderado', 'muy activo', 'sedentario'].sort()
    )
  })
})

describe('computeAdaptiveSuggestion', () => {
  const goals = { target_cal: 2000, cal_fixed: -300, prot: 150, fat: 60 }
  const now = Date.now()
  const daysAgo = (n) => new Date(now - n * 86400000).toISOString()
  const mealHistory6days = Array.from({ length: 6 }, (_, i) => ({ date: 'd' + i, cal: 2000 }))

  it('suggests raising calories when the user lost weight faster than expected', () => {
    const weightLog = [{ weight: 79, created_at: daysAgo(0) }, { weight: 80, created_at: daysAgo(10) }]
    const r = computeAdaptiveSuggestion(weightLog, mealHistory6days, goals)
    expect(r).not.toBeNull()
    expect(r.direction).toBe('up')
    expect(r.newTargetCal).toBeGreaterThan(goals.target_cal)
  })

  it('suggests lowering calories when the user lost weight slower than expected', () => {
    const weightLog = [{ weight: 79.9, created_at: daysAgo(0) }, { weight: 80, created_at: daysAgo(10) }]
    const r = computeAdaptiveSuggestion(weightLog, mealHistory6days, goals)
    expect(r).not.toBeNull()
    expect(r.direction).toBe('down')
    expect(r.newTargetCal).toBeLessThan(goals.target_cal)
  })

  it('returns null with fewer than 4 logged meal-days', () => {
    const weightLog = [{ weight: 79, created_at: daysAgo(0) }, { weight: 80, created_at: daysAgo(10) }]
    const tooFewDays = Array.from({ length: 2 }, (_, i) => ({ date: 'd' + i, cal: 2000 }))
    expect(computeAdaptiveSuggestion(weightLog, tooFewDays, goals)).toBeNull()
  })

  it('returns null with fewer than 2 weight entries', () => {
    const weightLog = [{ weight: 80, created_at: daysAgo(0) }]
    expect(computeAdaptiveSuggestion(weightLog, mealHistory6days, goals)).toBeNull()
  })

  it('returns null when no weight entry is 5-14 days old', () => {
    const weightLog = [{ weight: 79, created_at: daysAgo(0) }, { weight: 80, created_at: daysAgo(2) }]
    expect(computeAdaptiveSuggestion(weightLog, mealHistory6days, goals)).toBeNull()
  })

  it('returns null when the suggested change is too small to matter (<80 kcal)', () => {
    // Eating almost exactly at target and losing almost exactly the expected amount -> no real correction needed.
    const expectedLossKg = (300 * 10) / 7700
    const weightLog = [{ weight: 80 - expectedLossKg, created_at: daysAgo(0) }, { weight: 80, created_at: daysAgo(10) }]
    expect(computeAdaptiveSuggestion(weightLog, mealHistory6days, goals)).toBeNull()
  })
})

describe('computeStreak', () => {
  const dayStr = (n, base) => { const d = new Date(base); d.setDate(d.getDate() - n); return d.toISOString().split('T')[0] }

  it('counts consecutive days including today', () => {
    const now = new Date()
    const days = [dayStr(0, now), dayStr(1, now), dayStr(2, now), dayStr(10, now)]
    const from = new Date(now); from.setDate(from.getDate() - 60)
    const r = computeStreak(days, from, now)
    expect(r.current).toBe(3)
    expect(r.best).toBe(3)
  })

  it('grants a grace period when today is not logged yet', () => {
    const now = new Date()
    const days = [dayStr(1, now), dayStr(2, now), dayStr(3, now), dayStr(4, now), dayStr(5, now)]
    const from = new Date(now); from.setDate(from.getDate() - 60)
    const r = computeStreak(days, from, now)
    expect(r.current).toBe(5)
  })

  it('breaks the streak when both today and yesterday are missing', () => {
    const now = new Date()
    const days = [dayStr(2, now), dayStr(3, now), dayStr(4, now)]
    const from = new Date(now); from.setDate(from.getDate() - 60)
    const r = computeStreak(days, from, now)
    expect(r.current).toBe(0)
    expect(r.best).toBe(3)
  })

  it('returns zero for no logged days', () => {
    const now = new Date()
    const from = new Date(now); from.setDate(from.getDate() - 60)
    const r = computeStreak([], from, now)
    expect(r.current).toBe(0)
    expect(r.best).toBe(0)
  })

  it('keeps the historical best even when the current streak is shorter', () => {
    const now = new Date()
    const days = [dayStr(0, now), dayStr(1, now), dayStr(20, now), dayStr(21, now), dayStr(22, now), dayStr(23, now), dayStr(24, now)]
    const from = new Date(now); from.setDate(from.getDate() - 60)
    const r = computeStreak(days, from, now)
    expect(r.current).toBe(2)
    expect(r.best).toBe(5)
  })
})

describe('computeMicronutrientTotals', () => {
  it('scales micronutrients by grams logged', () => {
    const meals = [{ name:'naranja', grams:200 }]
    const r = computeMicronutrientTotals(meals)
    expect(r.vitaminC).toBe(MICRONUTRIENT_DB['naranja'].vitaminC * 2)
    expect(r.coveredCount).toBe(1)
    expect(r.totalCount).toBe(1)
  })

  it('sums micronutrients across multiple matched meals', () => {
    const meals = [{ name:'naranja', grams:100 }, { name:'espinaca', grams:100 }]
    const r = computeMicronutrientTotals(meals)
    expect(r.vitaminC).toBe(MICRONUTRIENT_DB['naranja'].vitaminC + MICRONUTRIENT_DB['espinaca'].vitaminC)
    expect(r.iron).toBe(MICRONUTRIENT_DB['espinaca'].iron)
    expect(r.coveredCount).toBe(2)
  })

  it('ignores meals with no micronutrient data (e.g. from AI photo or barcode) without crashing', () => {
    const meals = [{ name:'plato escaneado sin match', grams:150 }, { name:'naranja', grams:100 }]
    const r = computeMicronutrientTotals(meals)
    expect(r.coveredCount).toBe(1)
    expect(r.totalCount).toBe(2)
    expect(r.vitaminC).toBe(MICRONUTRIENT_DB['naranja'].vitaminC)
  })

  it('defaults to 100g when grams is missing', () => {
    const meals = [{ name:'naranja' }]
    const r = computeMicronutrientTotals(meals)
    expect(r.vitaminC).toBe(MICRONUTRIENT_DB['naranja'].vitaminC)
  })

  it('returns all-zero totals for an empty meal list', () => {
    const r = computeMicronutrientTotals([])
    expect(r.iron).toBe(0)
    expect(r.calcium).toBe(0)
    expect(r.coveredCount).toBe(0)
    expect(r.totalCount).toBe(0)
  })
})
