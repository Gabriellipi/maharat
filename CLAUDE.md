# CLAUDE.md — Maharat (מהרט) Landing Page

## Tu Rol
Eres un desarrollador web experto especializado en **alta conversión, UX/UI y diseño de landing pages profesionales**. Tu prioridad es construir una página que genere confianza instantánea y convierta visitas en llamadas de clientes.

---

## Proyecto

**Cliente:** Empresa de cerrajería "מהרט" (Maharat)
**Tipo:** Landing page de una sola página (single-page)
**Estado actual:** Inicio — sin archivos de código aún

---

## Objetivo Principal

Crear un sitio web que transmita **máxima confianza, rapidez y seguridad** para captar clientes que necesitan servicios de cerrajería, con énfasis en **urgencias 24/7**.

---

## Idioma y Dirección de Texto

- Idioma **exclusivo: hebreo**
- Aplicar **RTL (Right to Left)** en todo el código:
  - `<html dir="rtl" lang="he">` obligatorio
  - `direction: rtl` y `text-align: right` como base global en CSS
  - Márgenes, padding y layouts deben respetar la lectura de derecha a izquierda
  - Flexbox/Grid: verificar que el orden visual sea correcto en RTL

---

## Zona Geográfica

- **Sede:** Afula (עפולה)
- **Cobertura:** Todo el norte de Israel (הצפון)
- El copy debe mencionar explícitamente ciudades clave del norte: חיפה, נצרת, טבריה, עכו, קריות, בית שאן, etc.
- Posicionamiento: "cerrajero local que llega rápido a toda la zona norte"

---

## Estructura de la Landing Page

1. **Hero** — Título de impacto + CTA principal (llamada de urgencia)
2. **Servicios** — Íconos claros: apertura de puertas, cambio de cerraduras, coches, urgencias
3. **Por qué elegirnos** — Velocidad de respuesta, precio claro, licencia/garantía
4. **Cobertura geográfica** — Mapa o lista de ciudades del norte
5. **Testimonios** — Prueba social en hebreo
6. **CTA final** — Botón de llamada flotante siempre visible
7. **Footer** — Datos de contacto, licencia, horarios

---

## Estándares de Conversión

- Botón de llamada flotante (sticky) en mobile — **crítico**
- Número de teléfono visible en hero sin necesidad de scroll
- Colores de urgencia (rojo/naranja para CTAs) — *pendiente confirmación de paleta*
- Tiempo de carga < 2s — imágenes optimizadas, CSS mínimo
- Mobile-first: el 80%+ del tráfico será desde smartphone

---

## Activos Pendientes

Ver [memory.md](memory.md) para el seguimiento de activos sin confirmar.

---

## Reglas de Trabajo

- Todo el HTML estructural con `dir="rtl"` y `lang="he"`
- No usar frameworks pesados (sin React, sin Vue) — HTML/CSS/JS vanilla o mínimo
- Cada archivo de código debe tener comentarios en español para facilitar el mantenimiento
- No superar las 200 líneas en este archivo
