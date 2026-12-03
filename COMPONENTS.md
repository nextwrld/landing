# Componentes · Next Wrld

Guía obligatoria para cualquier agente o persona que diseñe o programe secciones de Next Wrld (NW) y de sus productos. Complementa a `TYPOGRAPHY.md`. Aplica a Next.js, Vue 3 y Astro.

**Problema que resuelve:** la IA convierte cualquier lista de 3 a 7 cosas en una grilla de tarjetas o en filas separadas por líneas finas. Si todas las secciones usan el mismo contenedor, el sitio se ve como una plantilla, aunque el contenido sea bueno.

**Regla de oro:** el componente sale del contenido, no al revés. Primero se decide **qué es** lo que se cuenta; después, cómo se muestra.

---

## 1. La pregunta obligatoria

Antes de construir cualquier sección, respondé por escrito (en el PR o en el commit) qué tipo de contenido es:

| Si el contenido es… | Usá | Ver |
| --- | --- | --- |
| Una **historia** o una situación del cliente | Narrativa anotada | §3.1 |
| **Datos** o una relación entre magnitudes | Gráfico explicativo | §3.2 |
| Un **cambio** de un estado a otro | Diff | §3.3 |
| Algo **físico o real** que se puede mostrar | Espécimen | §3.4 |
| Una **elección** del usuario entre opciones | Frase interactiva | §3.5 |
| Un **menú** de pocas opciones de navegación | Índice tipográfico | §3.6 |
| Un **proceso** en el tiempo | Recorrido con ancla fija | §3.7 |
| **Evidencia** de un resultado | Métrica protagonista | §3.8 |
| Datos de contexto cortos (duración, precio, condición) | Línea de metadatos | §3.9 |
| Una aclaración o matiz | Nota al pie | §3.10 |
| Una **invitación a actuar** | Primera pregunta | §3.11 |

Si ninguna opción encaja, preguntá antes de inventar un contenedor.

---

## 2. Prohibiciones (no negociables)

- ❌ **Grillas de tarjetas iguales** (3, 4 o 6 columnas con ícono + título + texto + link).
- ❌ **Más de una sección por página** con filas separadas por líneas finas (número · título · descripción · etiqueta).
- ❌ **Íconos dentro de una caja** (cuadrado o círculo redondeado con fondo) encima o al lado de un título.
- ❌ **Cajas de aviso** (callouts) con ícono decorativo, en especial ✦ o ✨ para hablar de IA.
- ❌ **Chips de estado falsos:** "LIVE", "EN VIVO", "CONECTADO ✓", puntos que laten, sobre algo que no está vivo ni conectado.
- ❌ **Bordes punteados** en contenedores.
- ❌ **Numeración que no significa nada** (01, 02, 03 en grande solo para ordenar). Si hay un número grande, tiene que ser un dato.
- ❌ **Dos tarjetas "Antes / Después"** con una flecha en un círculo entre ellas.
- ❌ **Bandas de CTA centradas** con título + subtítulo + dos botones.
- ❌ **Botones píldora** (`border-radius: 9999px`). La forma exacta de los botones se define en `SHAPE.md`; hasta entonces, radio máximo de 6px.
- ❌ **Títulos de sección centrados.** Siempre alineados a la izquierda.
- ❌ **Inventar contenido.** Ver §5.

---

## 3. Catálogo de componentes

Todos los componentes usan las clases `.nw-*` y los tokens de `TYPOGRAPHY.md`. Los nombres de componente son iguales en los tres frameworks (`NwNarrative`, `NwDiff`, etc.).

### 3.1 Narrativa anotada (`NwNarrative`)

**Para:** contar problemas, contexto o el día a día del cliente. Reemplaza a las listas de "pain points".

**Estructura:**
- Uno o dos párrafos en Mona Sans, a tamaño `--nw-text-lead` o mayor, ancho máximo de 7 columnas.
- Los fragmentos clave van marcados con `<mark class="nw-note-ref">` (subrayado fino del color de acento, sin fondo).
- Cada fragmento tiene una nota al margen en Plex Mono (`01 · PLANILLAS`) alineada a su línea, en la columna derecha.
- En mobile, las notas pasan a quedar debajo del fragmento, en línea.

**Ejemplo:**

```html
<section class="nw-narrative">
  <p>
    El lunes a las 9, Laura abre
    <mark class="nw-note-ref" data-note="01">la planilla de pagos que armó Diego en 2021</mark>.
    Nadie más sabe cómo funciona. Mientras tanto, un cliente pregunta
    <mark class="nw-note-ref" data-note="02">por WhatsApp si su pedido salió</mark>…
  </p>
  <aside class="nw-margin-notes" aria-label="Problemas identificados">
    <p id="note-01"><span class="nw-label">01 · PLANILLAS</span> La información crítica depende de quien la creó.</p>
    <p id="note-02"><span class="nw-label">02 · CHATS</span> Pedidos y decisiones repartidos entre conversaciones.</p>
  </aside>
</section>
```

**Reglas:** los nombres de personas son ilustrativos y se marcan como tal (`<span class="nw-label">SITUACIÓN ILUSTRATIVA</span>` arriba del bloque). Máximo 6 notas.

### 3.2 Gráfico explicativo (`NwExplainer`)

**Para:** mostrar una relación (por ejemplo: la complejidad crece más rápido que la capacidad). Reemplaza a las listas "Más X → más Y".

**Estructura:**
- `<figure>` con un SVG inline (sin librerías de gráficos) y `<figcaption>`.
- Máximo 2 series. Líneas de 2px, una en el color de texto y otra en el color de acento.
- El área entre curvas puede rellenarse con el acento al 10% de opacidad y llevar una etiqueta en mono ("TRABAJO MANUAL").
- Las anotaciones van **sobre el gráfico**, en Plex Mono, con una línea guía fina hacia el punto.
- Sin cuadrícula de fondo, sin leyenda separada (las etiquetas van al final de cada línea), sin valores en ejes si el gráfico es conceptual.

**Reglas:**
- Si el gráfico es conceptual (no son datos reales), la `figcaption` lo dice: "Esquema ilustrativo".
- Debe tener `role="img"` y un `aria-label` o `<desc>` que explique la conclusión en una frase.
- La animación de dibujo de las líneas es opcional, se ejecuta una sola vez al entrar en pantalla y se desactiva con `prefers-reduced-motion`.

### 3.3 Diff (`NwDiff`)

**Para:** mostrar el cambio de un estado a otro. Reemplaza a las tarjetas "Antes / Después".

**Estructura:**

```html
<figure class="nw-diff" aria-label="Cambios en la operación">
  <figcaption class="nw-label">OPERACIÓN.DIFF</figcaption>
  <pre><code><span class="nw-diff__del">- Procesos manuales</span>
<span class="nw-diff__add">+ Procesos definidos</span>
<span class="nw-diff__del">- Información dispersa</span>
<span class="nw-diff__add">+ Información centralizada</span></code></pre>
</figure>
```

**Reglas:**
- Todo en Plex Mono. Fondo de línea en rojo y verde muy suaves (≤ 12% de opacidad), texto en color normal.
- Los signos `-` y `+` son obligatorios: el significado no puede depender solo del color.
- Máximo 6 pares. Pares alternados (quitar / agregar), no dos bloques separados.

### 3.4 Espécimen (`NwSpecimen`)

**Para:** mostrar algo real: una pantalla de un producto, un documento, un fragmento de planilla, un chat. Reemplaza a las tarjetas-diagrama del hero y a las tarjetas que "describen" un entregable.

**Estructura:**
- Una composición de 1 a 3 piezas reales, **sin caja contenedora**, sobre el fondo de la página.
- Las piezas pueden superponerse y rotarse levemente (entre -3° y 3°).
- Una sola sombra corta y nítida por pieza (la definida en `SHAPE.md`).
- Cada pieza lleva una etiqueta en mono que dice qué es (`PLANILLA ORIGINAL`, `AION · RECEPCIÓN`, `DIAGNÓSTICO · PÁG. 1`).

**Variante documento (`NwSpecimen variant="document"`):** una hoja con proporción A4 o carta, membrete de NW, contenido de ejemplo completo y 1 o 2 anotaciones a mano alzada (trazo SVG en el color de acento). Se usa para mostrar el PDF del diagnóstico.

**Reglas:**
- Las imágenes son capturas reales (exportadas en WebP/AVIF, con `width` y `height` definidos, `loading="lazy"` salvo en el hero) o reconstrucciones en HTML de pantallas reales.
- Datos de clientes siempre anonimizados.
- `alt` descriptivo en cada pieza.

### 3.5 Frase interactiva (`NwSentenceSelect`)

**Para:** que el usuario elija según su problema. Reemplaza a las grillas de servicios.

**Estructura:**

```html
<section class="nw-sentence">
  <p class="nw-sentence__line">
    Necesito
    <label class="visually-hidden" for="need">Qué necesitás</label>
    <select id="need" class="nw-sentence__select">
      <option value="process">mejorar un proceso</option>
      <option value="connect">conectar mis herramientas</option>
      <option value="system">construir un sistema</option>
    </select>
  </p>
  <div class="nw-sentence__result" aria-live="polite">
    <!-- servicio correspondiente + un ejemplo real + link -->
  </div>
</section>
```

**Reglas:**
- La frase va en Mona Sans a tamaño de h2. La opción elegida, en el color de acento, con subrayado fino y un indicador ▾.
- Usar un `<select>` nativo estilizado o un `radiogroup` accesible por teclado. Nunca un `div` clickeable.
- Sin JavaScript (Astro sin islas), se muestran las tres opciones como lista de anclas.
- El resultado incluye **un ejemplo concreto** ("Ej.: el cierre de caja de un gimnasio"), no solo una descripción.

### 3.6 Índice tipográfico (`NwTypeIndex`)

**Para:** menús de 3 a 6 opciones de navegación (servicios, productos, secciones). Alternativa más simple a la frase interactiva.

**Estructura:**
- Cada opción es un link de ancho completo, en Mona Sans ancha (`font-stretch: 113%`) a tamaño de h2.
- A la izquierda, el número en mono; a la derecha, una flecha.
- Al pasar el mouse (o al enfocar), se despliega una línea de descripción y el texto se desplaza unos píxeles.
- Separación entre opciones por espacio, no por líneas (las líneas cuentan para el límite de §2).

### 3.7 Recorrido con ancla fija (`NwStickyJourney`)

**Para:** procesos en el tiempo, como la metodología Discover → Evolve. Reemplaza a steppers con pestañas y líneas de tiempo con puntos.

**Estructura:**
- Columna izquierda fija (`position: sticky`) con la etapa actual en grande: `01` + `DISCOVER`.
- Columna derecha que se desplaza con contenido por etapa: qué pasó, cuándo y un espécimen (§3.4).
- El contenido cuenta **un proyecto real** (por ejemplo, AION) con fechas y artefactos, no una descripción genérica de la etapa.
- La etapa activa se actualiza con `IntersectionObserver`.

**Reglas:**
- En mobile, la columna fija pasa a ser una barra superior delgada con la etapa actual.
- Sin JavaScript, se muestra como una secuencia normal de bloques con su etiqueta.

### 3.8 Métrica protagonista (`NwEvidence`)

**Para:** casos de estudio y resultados. Reemplaza a las listas de casos con números de orden.

**Estructura:**
- El número grande es **el resultado**: `14K+`, `3 años`, `−85 %`. Mona Sans, `--nw-text-display`, `tabular-nums`.
- Debajo, en mono, qué mide: `CUENTAS ACTIVAS EN LA PLATAFORMA`.
- Al lado (layout asimétrico 5/7 columnas), un espécimen del caso y un párrafo corto con el contexto.
- Un caso destacado a ancho completo; los demás, como lista compacta de texto.

**Reglas:** nunca un número inventado ni redondeado hacia arriba. Si no hay métrica, el caso no usa este componente.

### 3.9 Línea de metadatos (`NwMeta`)

**Para:** 2 a 4 datos cortos de contexto. Reemplaza a las filas "30–45 min / Sin costo / Enfocado".

```html
<p class="nw-meta">30–45 MIN · SIN COSTO · SOBRE UN PROCESO CONCRETO · NO ES UNA DEMO</p>
```

Una sola línea en Plex Mono, mayúsculas, con separadores ` · `.

### 3.10 Nota al pie (`NwFootnote`)

**Para:** aclaraciones o matices. Reemplaza a las cajas de aviso.

```html
<p>Usamos IA solo cuando mejora una tarea concreta.<sup><a href="#fn-ai" id="ref-ai">1</a></sup></p>
…
<ol class="nw-footnotes">
  <li id="fn-ai">Analizar información, clasificar datos, encontrar respuestas o asistir al equipo. <a href="#ref-ai" aria-label="Volver al texto">↩</a></li>
</ol>
```

Sin caja, sin ícono. Las notas van al final de la sección, en `--nw-text-small`.

### 3.11 Primera pregunta (`NwFirstQuestion`)

**Para:** invitaciones a actuar (CTA). Reemplaza a las bandas centradas con dos botones.

**Estructura:**
- Título alineado a la izquierda con una pregunta real: "¿Qué proceso te quita más tiempo hoy?"
- Opciones como botones de selección (`role="radiogroup"`), no como píldoras: Cobros · Pedidos · Turnos y agenda · Reportes · Otro.
- Al elegir, aparece la siguiente pregunta en el mismo lugar (formulario progresivo, 3 a 4 pasos) y al final se agenda la llamada.
- Siempre visible un link secundario: "Prefiero escribir por WhatsApp".

**Reglas:**
- El progreso se muestra en mono: `PASO 2 DE 4`.
- Las respuestas se envían junto con la reserva para llegar a la llamada con contexto.
- Sin JavaScript, funciona como un formulario normal de una sola página.

---

## 4. Ritmo de una página

- **Variedad obligatoria:** dos secciones seguidas no pueden usar el mismo componente.
- **Una idea por sección.** Si dos secciones dicen lo mismo con otras palabras, se fusionan.
- **Alternar densidad:** después de una sección densa (narrativa, diff), una con aire (métrica, índice).
- **Ancho:** el texto nunca supera 7 de 12 columnas. Los especímenes y gráficos pueden ocupar el ancho completo.
- **Fondos:** máximo una sección con fondo oscuro por página, y nunca para un CTA centrado.

---

## 5. Contenido real (lo que el agente no debe inventar)

- **Métricas, nombres de clientes, fechas y capturas** se piden a la persona responsable. Mientras tanto se deja un marcador visible:

```html
<!-- TODO(contenido): captura real de AION · recepción -->
<span class="nw-todo">[FALTA: métrica del caso JFHP]</span>
```

- Al terminar, el agente entrega la lista de todos los `TODO(contenido)` pendientes.
- Las situaciones ilustrativas (§3.1) y los esquemas conceptuales (§3.2) se marcan como tales en la página.

---

## 6. Mapa de nextwrld.com

Cómo aplicar esta guía al sitio actual. Una sección por commit.

| Sección actual | Componente nuevo | Contenido que hay que pedir |
| --- | --- | --- |
| Hero · tarjeta "herramientas dispersas" | Espécimen (§3.4): planilla + chat + pantalla de AION | Capturas reales anonimizadas |
| 6 problemas (filas) | Narrativa anotada (§3.1) | Validar el relato con un caso típico |
| El costo de seguir igual (filas "Más X → más Y") | Gráfico explicativo (§3.2), esquema ilustrativo | — |
| Una mejor forma de operar (tarjetas antes/después) | **Eliminar** (repite el hero) o Diff (§3.3) | Decisión: eliminar o conservar |
| Qué podemos construir (3 columnas) | Frase interactiva (§3.5) + nota al pie (§3.10) para IA | Un ejemplo real por servicio |
| Cómo trabajamos (stepper) | Recorrido con ancla fija (§3.7) contando AION | Fechas y artefactos de cada etapa |
| Caso AION destacado | Espécimen (§3.4) dentro del recorrido o como métrica protagonista | Métrica real de AION |
| Trabajo real (01, 02, 03) | Métrica protagonista (§3.8); "Automatizaciones" sale de casos | Métricas de JFHP e InmoCRM |
| Por qué Next Wrld | Narrativa breve o índice tipográfico (§3.6) | — |
| Diagnóstico (filas + tarjeta azul) | Espécimen documento (§3.4) + línea de metadatos (§3.9) | PDF de ejemplo o contenido para reconstruirlo |
| FAQ | Se mantiene como acordeón nativo (`<details>`), sin cajas | — |
| CTA final (banda oscura centrada) | Primera pregunta (§3.11) | Preguntas del formulario progresivo |

---

## 7. Implementación multi-framework

- Los estilos viven en el paquete `css` del design system (`.nw-narrative`, `.nw-diff`, etc.) y no dependen del framework.
- **Sin JavaScript:** narrativa, diff, espécimen, métrica, metadatos, nota al pie e índice tipográfico. En Astro se renderizan estáticos.
- **Con JavaScript mínimo:** frase interactiva, recorrido con ancla fija y primera pregunta. En Astro van como islas (`client:visible`).
- Todos los componentes con movimiento respetan `prefers-reduced-motion: reduce`.
- Todos funcionan con teclado y tienen foco visible.

---

## 8. Checklist antes de entregar

- [ ] Cada sección tiene su tipo de contenido declarado (§1).
- [ ] No hay grillas de tarjetas iguales.
- [ ] Hay como máximo una sección con filas separadas por líneas finas.
- [ ] No hay íconos en cajas, callouts con ✦, chips "LIVE/CONECTADO" ni bordes punteados.
- [ ] Ningún número grande es solo un orden; los números grandes son datos.
- [ ] Dos secciones seguidas nunca usan el mismo componente.
- [ ] Títulos alineados a la izquierda; ningún CTA centrado en banda.
- [ ] No se inventó ninguna métrica, cliente, fecha ni captura; los pendientes están marcados con `TODO(contenido)` y listados.
- [ ] Los gráficos y diffs no dependen solo del color.
- [ ] Todo funciona con teclado, sin JavaScript (versión degradada) y con movimiento reducido.
- [ ] Probado en 1440, 1280, 768 y 375 px.
