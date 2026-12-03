# Tipografía · Next Wrld

Guía obligatoria para cualquier agente o persona que diseñe o programe interfaces de Next Wrld (NW) y de sus productos (AION, InmoCRM y siguientes). Aplica a Next.js, Vue 3 y Astro por igual.

**Regla de oro:** solo dos familias. **Mona Sans** para todo lo que se lee. **IBM Plex Mono** para todo lo que se *etiqueta*. Ninguna otra fuente, ninguna cursiva.

---

## 1. Roles de cada fuente

| Fuente | Rol | Se usa en |
| --- | --- | --- |
| **Mona Sans** (variable: peso + ancho) | Voz principal | Títulos, párrafos, botones, navegación, formularios, tablas, valores de KPI |
| **IBM Plex Mono** (400 y 500) | Firma de sistema | Etiquetas de sección, kickers, metadatos, estados, versiones, IDs, fechas técnicas, unidades, microtexto |

Si dudás: **¿es contenido para leer?** → Mona Sans. **¿Es una etiqueta, un dato técnico o un rótulo?** → Plex Mono.

---

## 2. Prohibiciones (no negociables)

- ❌ **Cursivas.** Nunca `font-style: italic`, `<i>`, ni `<em>` con estilo itálico. Todo `em`, `i`, `blockquote`, `cite`, `.closing` lleva `font-style: normal`.
- ❌ **Otras familias.** No Inter, Geist, Space Grotesk, Poppins, Montserrat, Newsreader ni ninguna serif. No mezclar una tercera fuente "solo para un detalle".
- ❌ **Plex Mono en párrafos** o en textos de más de una línea.
- ❌ **Plex Mono en títulos** (h1–h3).
- ❌ **Mona Sans al ancho máximo (125)** en texto corrido o botones.
- ❌ **Pesos 800–900** en Mona Sans. Ni 300 o menos en tamaños chicos.
- ❌ **Mayúsculas sostenidas en Mona Sans.** Las mayúsculas son exclusivas de las etiquetas en Plex Mono.
- ❌ **Subrayados o negritas para enfatizar dentro de títulos.** El énfasis se hace con color (ver §5).

---

## 3. Tokens

Definir una sola vez como variables CSS (capa NW del design system). Los productos **no** sobrescriben las familias ni la escala; solo pueden sobrescribir colores.

```css
:root {
  /* Familias */
  --nw-font-sans: "Mona Sans", system-ui, -apple-system, "Segoe UI", sans-serif;
  --nw-font-mono: "IBM Plex Mono", ui-monospace, "SFMono-Regular", Menlo, monospace;

  /* Anchos de Mona Sans (eje wdth) */
  --nw-wdth-display: 113;   /* títulos h1–h2 */
  --nw-wdth-heading: 106;   /* h3–h4, títulos de tarjetas */
  --nw-wdth-text: 100;      /* texto, UI, tablas */

  /* Escala */
  --nw-text-display: clamp(2.75rem, 5vw, 4.25rem); /* h1 */
  --nw-text-h2: clamp(2rem, 3.4vw, 2.875rem);
  --nw-text-h3: clamp(1.375rem, 2vw, 1.625rem);
  --nw-text-h4: 1.125rem;
  --nw-text-lead: 1.1875rem;  /* párrafo destacado bajo un título */
  --nw-text-body: 1rem;
  --nw-text-small: 0.875rem;
  --nw-text-label: 0.75rem;   /* Plex Mono */
  --nw-text-micro: 0.6875rem; /* Plex Mono, mínimo absoluto */
  --nw-text-kpi: clamp(1.75rem, 3vw, 2.25rem);
}
```

---

## 4. Escala y estilos por elemento

### Mona Sans

| Elemento | Tamaño | Peso | Ancho (`wdth`) | Interlineado | Espaciado |
| --- | --- | --- | --- | --- | --- |
| h1 (hero) | `--nw-text-display` | 600 | 113 | 1.02 | -0.02em |
| h2 (sección) | `--nw-text-h2` | 600 | 113 | 1.08 | -0.015em |
| h3 | `--nw-text-h3` | 600 | 106 | 1.2 | -0.01em |
| h4 / título de tarjeta | `--nw-text-h4` | 600 | 106 | 1.3 | 0 |
| Lead | `--nw-text-lead` | 400 | 100 | 1.55 | 0 |
| Párrafo | `--nw-text-body` | 400 | 100 | 1.6 | 0 |
| Texto chico / ayuda | `--nw-text-small` | 400 | 100 | 1.5 | 0 |
| Botón | `--nw-text-body` | 600 | 100 | 1 | 0 |
| Navegación | `--nw-text-small`–`body` | 500 | 100 | 1 | 0 |
| Valor de KPI | `--nw-text-kpi` | 600 | 106 | 1 | -0.01em |
| Celda de tabla | `--nw-text-small` | 400 | 100 | 1.4 | 0 |
| Encabezado de tabla | → usa Plex Mono (etiqueta) | | | | |

Reglas:
- Títulos con `text-wrap: balance`. Un h1 ocupa **3 a 4 líneas** en desktop y **nunca deja una palabra sola** en la última línea.
- Párrafos con `text-wrap: pretty` y un ancho máximo de **60–70 caracteres** (`max-width: 65ch`).
- Peso máximo permitido: **700**, y solo en casos puntuales de UI (por ejemplo, un total en una factura).

### IBM Plex Mono

| Elemento | Tamaño | Peso | Mayúsculas | Espaciado |
| --- | --- | --- | --- | --- |
| Etiqueta de sección / kicker | `--nw-text-label` | 400 | Sí | 0.12em |
| Encabezado de tabla | `--nw-text-label` | 500 | Sí | 0.08em |
| Insignia de estado | `--nw-text-label` | 500 | Sí | 0.06em |
| Metadato (`PDF · 2 PÁG.`, `V 1.0`) | `--nw-text-label` | 400 | Sí | 0.08em |
| Microtexto bajo CTA | `--nw-text-micro`–`label` | 400 | No | 0.02em |
| ID, código, timestamp | `--nw-text-small` | 400 | No | 0 |
| Unidad junto a un KPI (`ARS`, `%`) | `--nw-text-label` | 400 | Sí | 0.06em |

---

## 5. Énfasis sin cursiva

El énfasis dentro de un título se marca **solo con color**, nunca con cursiva, negrita extra ni subrayado.

```html
<h1>
  Tu empresa no debería crecer
  <span class="nw-accent">multiplicando trabajo manual.</span>
</h1>
```

```css
.nw-accent { color: var(--nw-color-text-muted); font-style: normal; font-weight: inherit; }
```

- Variante permitida: `color: var(--nw-color-accent)` (azul de marca o acento del producto).
- Una sola zona de énfasis por título.
- Verificar contraste mínimo **4.5:1** del color de énfasis contra el fondo.

---

## 6. Formato de etiquetas (firma NW)

Las etiquetas en Plex Mono siguen siempre este formato:

```
01 / DISCOVER
SOFTWARE PARA OPERACIONES QUE ESTÁN CRECIENDO
NEXT WRLD · SISTEMA
PDF · 2 PÁG.
V 1.4.0
```

- Numeración con dos dígitos: `01`, `02`… nunca `1.` ni `#1`.
- Separador de jerarquía: ` / ` (con espacios). Separador de metadatos: ` · `.
- Opcional: una línea horizontal corta antes del kicker (`——`) del mismo color que el texto.
- Color: texto secundario o acento. Nunca negro pleno.

---

## 7. Números y datos

- Toda cifra que pueda compararse o cambiar (KPIs, tablas, precios, contadores) lleva `font-variant-numeric: tabular-nums;`.
- En tablas: columnas numéricas alineadas a la derecha, en Mona Sans con `tabular-nums`.
- El **valor** de un KPI va en Mona Sans. La **etiqueta** y la **unidad** van en Plex Mono.

```html
<div class="nw-kpi">
  <span class="nw-label">INGRESOS DE HOY</span>
  <span class="nw-kpi__value">$ 428.500</span>
  <span class="nw-kpi__unit">ARS</span>
</div>
```

---

## 8. Carga de fuentes por framework

Mona Sans se carga **siempre como variable** con los ejes `wght` y `wdth`. Plex Mono, con pesos 400 y 500. Siempre `font-display: swap` y subset `latin` (incluye ñ, tildes, ¿ ¡).

### Next.js (`next/font/google`)

```ts
import { Mona_Sans, IBM_Plex_Mono } from "next/font/google";

export const sans = Mona_Sans({
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
  variable: "--nw-font-sans",
});

export const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--nw-font-mono",
});
// En el layout: <html className={`${sans.variable} ${mono.variable}`}>
```

### Vue 3 y Astro (Fontsource, self-hosted)

```bash
npm i @fontsource-variable/mona-sans @fontsource/ibm-plex-mono
```

```ts
// main.ts (Vue) o layout base (Astro)
import "@fontsource-variable/mona-sans/wdth.css"; // incluye ejes wght + wdth
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
```

Con Fontsource, la familia variable se llama `"Mona Sans Variable"`: ajustar `--nw-font-sans` a `"Mona Sans Variable", "Mona Sans", system-ui, sans-serif`.

> Antes de instalar, verificar en el registro que los nombres de paquete y del archivo con el eje `wdth` sigan vigentes. Si no lo están, usar los archivos oficiales de [github.com/github/mona-sans](https://github.com/github/mona-sans) con `@font-face`.

### Uso del eje de ancho

```css
h1, h2 { font-family: var(--nw-font-sans); font-stretch: 113%; }
/* Si font-stretch no aplica en algún navegador: */
h1, h2 { font-variation-settings: "wdth" 113; }
```

---

## 9. Base CSS mínima

```css
html { font-family: var(--nw-font-sans); font-size: 100%; -webkit-font-smoothing: antialiased; }
body { font-size: var(--nw-text-body); line-height: 1.6; font-stretch: 100%; }

em, i, cite, blockquote, .closing { font-style: normal; }

h1 { font-size: var(--nw-text-display); font-weight: 600; font-stretch: 113%; line-height: 1.02; letter-spacing: -0.02em; text-wrap: balance; }
h2 { font-size: var(--nw-text-h2);      font-weight: 600; font-stretch: 113%; line-height: 1.08; letter-spacing: -0.015em; text-wrap: balance; }
h3 { font-size: var(--nw-text-h3);      font-weight: 600; font-stretch: 106%; line-height: 1.2; }
p  { max-width: 65ch; text-wrap: pretty; }

.nw-label {
  font-family: var(--nw-font-mono);
  font-size: var(--nw-text-label);
  font-weight: 400;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  line-height: 1.4;
}

table, .nw-kpi__value, .nw-num { font-variant-numeric: tabular-nums; }
```

En Tailwind, mapear estas variables en el preset (`fontFamily.sans`, `fontFamily.mono`) y **no** usar las clases `italic`, `font-serif`, `font-extrabold` ni `font-black`.

---

## 10. Checklist antes de entregar

- [ ] Solo hay dos familias cargadas: Mona Sans y IBM Plex Mono.
- [ ] No queda ningún `italic` en CSS, clases ni componentes.
- [ ] h1 y h2 usan ancho 113, peso 600 y `text-wrap: balance`.
- [ ] El h1 ocupa 3–4 líneas en 1280 px y no deja palabras sueltas.
- [ ] Plex Mono solo aparece en etiquetas, metadatos, estados, IDs y unidades.
- [ ] Las etiquetas siguen el formato `01 / NOMBRE` y ` · ` para metadatos.
- [ ] Todas las cifras comparables tienen `tabular-nums`.
- [ ] El énfasis en títulos es por color y su contraste es ≥ 4.5:1.
- [ ] Probado en 1440, 1280, 768 y 375 px.
- [ ] Ñ, tildes, ¿ y ¡ se renderizan con la fuente correcta (sin fallback).
