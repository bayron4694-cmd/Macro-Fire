// Vercel Edge Function — busca cada alimento en USDA FoodData Central y devuelve
// sus macros reales por 100g, para verificar (no solo confiar en lo que el modelo
// de IA "recuerda") los números que muestra IA Foto y Cálculo Manual.
//
// Requiere USDA_API_KEY como variable de entorno en Vercel para uso real — es
// gratuita e instantánea en https://fdc.nal.usda.gov/api-key-signup.html.
// Sin ella cae a DEMO_KEY, que funciona pero con límite muy bajo (30/hora).

export const config = { runtime: 'edge' }

const NUTRIENT_IDS = { cal: 1008, prot: 1003, carbs: 1005, fat: 1004, fiber: 1079 }
// Algunos alimentos reportan energía/fibra con un nutrientNumber distinto al nutrientId moderno.
const NUTRIENT_NUMBERS = { cal: '208', prot: '203', carbs: '205', fat: '204', fiber: '291' }

const extractNutrient = (foodNutrients, key) => {
  const match = foodNutrients.find(n =>
    n.nutrientId === NUTRIENT_IDS[key] || n.nutrientNumber === NUTRIENT_NUMBERS[key]
  )
  return match ? match.value : null
}

const searchOne = async (query, apiKey) => {
  try {
    const url = `https://api.nal.usda.gov/fdc/v1/foods/search?api_key=${apiKey}&pageSize=5&dataType=Foundation,SR%20Legacy,Survey%20(FNDDS)&query=${encodeURIComponent(query)}`
    const resp = await fetch(url)
    if (!resp.ok) return null
    const data = await resp.json()
    const foods = Array.isArray(data?.foods) ? data.foods : []
    for (const food of foods) {
      const fn = Array.isArray(food.foodNutrients) ? food.foodNutrients : []
      const cal = extractNutrient(fn, 'cal')
      const prot = extractNutrient(fn, 'prot')
      const carbs = extractNutrient(fn, 'carbs')
      const fat = extractNutrient(fn, 'fat')
      if (cal == null || prot == null || carbs == null || fat == null) continue
      const fiber = extractNutrient(fn, 'fiber')
      return {
        matchedName: food.description,
        per100g: { cal, prot, carbs, fat, fiber: fiber ?? 0 },
      }
    }
    return null
  } catch {
    return null
  }
}

export default async function handler(req) {
  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Content-Type': 'application/json; charset=utf-8',
  }

  if (req.method === 'OPTIONS') return new Response(null, { status: 200, headers: corsHeaders })
  if (req.method !== 'POST') return new Response('Method not allowed', { status: 405 })

  try {
    const { queries } = await req.json()
    if (!Array.isArray(queries) || !queries.length) {
      return new Response(JSON.stringify({ error: { message: 'queries requerido' } }), { status: 400, headers: corsHeaders })
    }

    const apiKey = process.env.USDA_API_KEY || 'DEMO_KEY'
    const results = await Promise.all(queries.slice(0, 12).map(q => searchOne(String(q || ''), apiKey)))

    return new Response(JSON.stringify({ results }), { status: 200, headers: corsHeaders })
  } catch (err) {
    return new Response(JSON.stringify({ error: { message: err.message } }), { status: 500, headers: corsHeaders })
  }
}
