---
name: seo-web
description: Mejorar que MACRO FIRE aparezca en Google y en buscadores con IA (ChatGPT, Gemini, Perplexity) — título, descripción, encabezados, datos estructurados, sitemap, robots, llms.txt, velocidad. Usar al cambiar la landing o el index.html de la app, o cuando se pregunte cómo conseguir usuarios por búsqueda.
---

# SEO y búsqueda con IA (adaptado de brand-developer, 4 dic 2026)

A diferencia de un negocio local (no aplica Google Business Profile), MACRO FIRE es una app web — el SEO se enfoca en la landing pública y el `index.html`.

## Qué revisar
1. **Palabras clave naturales:** "calculadora de macros", "contador de calorías con IA", "seguimiento nutricional", "análisis de comida por foto" — deben aparecer en el título, el H1 y la descripción de forma natural, sin relleno.
2. **Metadatos:** `<title>`, `<meta name="description">`, Open Graph y canonical en `index.html`. Un solo H1 por página.
3. **Datos estructurados (JSON-LD):** tipo `SoftwareApplication` o `WebApplication` con nombre, descripción y categoría, si se construye una landing pública.
4. **Velocidad:** imágenes en WebP/optimizadas, nada de bloqueos de render innecesarios (la app ya es liviana, ~130KB gzip).
5. **`llms.txt` y `sitemap.xml`:** si se publica una landing separada del app shell, agregar ambos para que los buscadores con IA entiendan qué es la app y qué ofrece.
6. **Nunca inventar reseñas, cifras de usuarios o resultados** que no se puedan verificar.
7. Esto aplica a una futura landing pública de marketing, no a la SPA autenticada en sí (que no es indexable por diseño).
