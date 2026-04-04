# skill_nuevo_producto.md
## SOP — Agregar un nuevo producto o servicio a la landing de מהרט

> Ejecutar este SOP **cada vez** que el usuario pida añadir una cerradura, accesorio o servicio nuevo a la página.

---

## PASO 1 — Recepción e investigación del producto

1. Leer atentamente el mensaje del usuario e identificar:
   - Nombre comercial del producto / servicio
   - Marca (ej. Elock, Mul-T-Lock, ASSA ABLOY, etc.)
   - Imagen adjunta — analizarla para extraer:
     - Diseño físico (forma, materiales, color, acabado)
     - Funcionalidades visibles (teclado, lector biométrico, app, etc.)
     - Logotipo o branding de la marca

2. Si el usuario **no adjuntó imagen**, preguntar antes de continuar.

3. Registrar en [memory.md](memory.md) el nuevo producto como activo confirmado.

---

## PASO 2 — Copywriting persuasivo en hebreo (RTL)

**Reglas absolutas de redacción:**

| Regla | Detalle |
|-------|---------|
| **Idioma** | Hebreo exclusivamente. Sin mezclar inglés salvo nombre de marca |
| **Dirección** | RTL en todo el HTML/CSS estructural |
| **Tono** | Urgencia · Seguridad · Confianza · Profesionalismo |
| **❌ Precios** | NUNCA incluir precios, rangos, ni indicaciones de costo |
| **❌ Stock** | No mencionar disponibilidad ni cantidades |
| **✅ CTA** | Siempre WhatsApp — texto: `שאל אותנו ב-WhatsApp` |

**Estructura de copy para cada sección nueva:**

```
1. TÍTULO (h2/h3)   — Beneficio principal + nombre del producto
2. SUBTÍTULO        — Propuesta de valor en 1 línea
3. DESCRIPCIÓN      — 2-3 frases persuasivas sobre seguridad/confianza
4. FEATURES (6 max) — Lista de funcionalidades clave con íconos FA
5. NOTA מהרט        — Siempre enfatizar que מהרט realiza la instalación
6. CTA              — Botón WhatsApp con mensaje pre-llenado en hebreo
```

**Plantilla de nota de instalación (copiar siempre):**
> "ההתקנה המקצועית מבוצעת על ידי **צוות מהרט** – מנעולן מוסמך ומבוטח עם ניסיון של 15+ שנים"

**Plantilla de URL WhatsApp con mensaje pre-llenado:**
```
https://wa.me/9720504303939?text=שלום%2C%20אני%20מעוניין%20לשמוע%20על%20[NOMBRE_PRODUCTO]
```

---

## PASO 3 — Código HTML

**Checklist estructural antes de escribir el HTML:**

- [ ] `dir="rtl"` presente en el `<html>` raíz (ya existente)
- [ ] El `id` de la nueva sección es único y en inglés lowercase (ej. `id="smart-lock-2"`)
- [ ] La sección usa clases del sistema existente: `.section`, `.section-alt`, `.container`
- [ ] El layout sigue la grilla de 2 columnas: contenido (derecha RTL) + media (izquierda RTL)
- [ ] El botón CTA usa `.btn.btn-whatsapp.btn-lg` — nunca otro color para este CTA
- [ ] Se incluye badge de marca con `.elock-partner-badge` o equivalente
- [ ] Se incluye nota de instalación מהרט con `.expert-install-note`
- [ ] Si hay video: usar `<div class="video-placeholder">` con comentario de dónde pegar el iframe
- [ ] Si no hay imagen real: construir visual CSS del producto (no depender de imágenes externas)
- [ ] Agregar el link de la nueva sección al `<nav>` con clase `.nav-premium` si es producto destacado

**Estructura HTML base (copiar y adaptar):**

```html
<!-- ===== [NOMBRE SECCIÓN] ===== -->
<section class="section [section-alt si es sección alterna] [nombre]-section" id="[id-unico]">
    <div class="sl-bg-glow"></div>
    <div class="container">

        <div class="section-header">
            <span class="section-tag sl-tag">
                <i class="fas fa-[icono]"></i> [etiqueta corta en hebreo]
            </span>
            <h2>[Título] — <span class="accent">[Palabra clave]</span></h2>
            <p class="section-sub">[Subtítulo persuasivo]</p>
        </div>

        <div class="sl-layout">
            <!-- RIGHT: Contenido (primero en HTML = derecha en RTL) -->
            <div class="sl-content">
                <!-- badge de marca -->
                <!-- título del producto -->
                <!-- descripción -->
                <!-- features grid -->
                <!-- nota מהרט -->
                <!-- CTA WhatsApp -->
            </div>

            <!-- LEFT: Media (segundo en HTML = izquierda en RTL) -->
            <div class="sl-media">
                <!-- product-card con visual CSS -->
                <!-- video-player-card -->
            </div>
        </div>

    </div>
</section>
```

---

## PASO 4 — Código CSS

**Reglas de estilo:**

| Token | Valor |
|-------|-------|
| Fondo primario | `var(--bg)` / `var(--bg-alt)` |
| Color acento | `var(--accent)` → `#00C8F0` |
| Tipografía | `Heebo` — pesos 400/700/900 |
| Botón CTA | `#25D366` (WhatsApp verde) — nunca cyan para este botón |
| Radio de cards | `var(--r-lg)` → `20px` |
| Bordes | `var(--accent-bdr)` → `rgba(0,200,240,.22)` |

**Checklist CSS antes de entregar:**

- [ ] Reutilizar clases existentes (`.sl-layout`, `.sl-content`, `.sl-media`, `.sl-features`, etc.)
- [ ] Solo agregar CSS nuevo para elementos realmente únicos de esta sección
- [ ] Efectos hover con `transform: translateY(-4px)` y `box-shadow` de acento
- [ ] Responsive: añadir breakpoints en `@media (max-width: 1024px)` y `@media (max-width: 768px)`
- [ ] Si hay visual CSS del producto: usar gradientes metálicos coherentes con la identidad del producto
- [ ] NO usar `!important` salvo caso absolutamente justificado

---

## PASO 5 — Integración en el archivo

**Orden de inserción recomendado en `index.html`:**

```
Hero → Coverage Strip → Reasons → How it Works → Stats
→ Services → [NUEVO PRODUCTO AQUÍ] → Coverage → Testimonials → FAQ → CTA → Footer
```

> Si son múltiples productos, cada uno va en su propia `<section>` alternando `.section` y `.section-alt`.

**Después de insertar:**
1. Verificar que el `id` fue añadido al `<nav>` si corresponde
2. Verificar que no hay conflictos de clase con secciones existentes

---

## PASO 6 — Screenshot de verificación

**Obligatorio después de cada integración:**

```javascript
// Script puppeteer — ejecutar con: node /tmp/sl_screenshot.js
const puppeteer = require('/tmp/node_modules/puppeteer');
(async () => {
  const browser = await puppeteer.launch({ args: ['--no-sandbox'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto('file:///Users/gabriel/Downloads/Maharat/Web%20fatago/index.html',
    { waitUntil: 'networkidle0', timeout: 30000 });
  await new Promise(r => setTimeout(r, 1800));

  const y = await page.evaluate(id => {
    const el = document.querySelector(id);
    return el ? Math.round(el.getBoundingClientRect().top + window.scrollY) : 0;
  }, '#[ID_DE_LA_NUEVA_SECCION]');

  await page.evaluate(y => window.scrollTo(0, y - 80), y);
  await new Promise(r => setTimeout(r, 500));
  await page.screenshot({ path: '/tmp/nuevo_producto_top.png' });

  await page.evaluate(y => window.scrollTo(0, y + 500), y);
  await new Promise(r => setTimeout(r, 400));
  await page.screenshot({ path: '/tmp/nuevo_producto_bottom.png' });

  await browser.close();
  console.log('screenshots listos');
})();
```

Capturar y mostrar al usuario **mínimo 2 screenshots**:
- `_top.png` — parte superior de la sección (titular, media)
- `_bottom.png` — parte inferior (features, CTA, notas)

---

## CHECKLIST FINAL (antes de declarar la tarea completa)

```
[ ] Texto 100% en hebreo, dirección RTL
[ ] Cero precios mencionados en cualquier forma
[ ] CTA apunta a WhatsApp con mensaje pre-llenado en hebreo
[ ] Branding de la marca visible pero subordinado al nombre מהרט
[ ] Nota de instalación מהרט presente y destacada
[ ] Video placeholder incluido con comentario de instrucción
[ ] Visual CSS del producto (si no hay imagen real)
[ ] Sección añadida al nav si es producto premium
[ ] CSS responsive para tablet y mobile
[ ] 2 screenshots tomados y mostrados al usuario
[ ] memory.md actualizado con el nuevo producto
```

---

## Ejemplo de uso

**Trigger:** El usuario escribe algo como:
> "Agrega una sección para la cerradura Mul-T-Lock MT5+ con esta imagen..."

**Respuesta esperada:**
1. Analizar imagen → extraer features visuales
2. Redactar copy hebreo → sin precios, tono seguridad
3. Código HTML con `id="multlock-mt5"` → layout sl-layout
4. CSS reutilizando clases existentes + visual CSS del candado
5. Insertar entre servicios y cobertura
6. Screenshots top + bottom
7. Actualizar memory.md

---

*Archivo creado: 2026-04-04 | Proyecto: מהרט Landing Page*
