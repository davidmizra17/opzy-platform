# Diseño · Librería de secciones (Tarea 4 de la Fase 1)

Fecha: 2026-11-27
Estado: propuesta para aprobación
Alcance: `frontend/packages/sections`, `frontend/packages/renderer`, archivos generados en `backend/apps/pages/schema/`

## 1. Intención y por qué

La librería de secciones **es** el producto. El agente de IA nunca escribe HTML ni CSS: elige secciones del catálogo y rellena sus props mediante `update_page` (ADR 0003). Por eso la calidad de una página de cliente está acotada por dos cosas: cuántas secciones existen y qué tan bien se ve el tema que todas comparten.

Hoy existen 3 secciones (`hero-split`, `services-grid`, `contact`) y un tema con 3 paletas, 2 tipografías y 4 radios. El tema no tiene noción de elevación, borde, ni escala tipográfica. La consecuencia práctica: la página de una panadería se ve genérica no por falta de secciones, sino porque los primitivos del tema no alcanzan para que se vea cálida y local.

Este trabajo entrega las 10 secciones que falta y, antes, los primitivos del tema sobre los que se apoyan.

**Referencias de calidad** (no de estética): manus.im, motion.dev, ui.watermelon.sh. Se toman como barra de pulido y de detalle, no como lenguaje visual. Las páginas de clientes deben verse cálidas y locales, no como producto para desarrolladores. Watermelon UI es React, así que nada es copiable: los patrones se reconstruyen en Vue 3.

## 2. Objetivos

- 10 secciones nuevas: `about`, `gallery`, `testimonials`, `menu-or-prices`, `faq`, `map`, `footer`, `hero-centered`, `hero-full-image`, `hero-minimal`.
- Primitivos del tema suficientes para que las 13 secciones se vean coherentes y cálidas.
- Tres paletas con intención de giro de negocio, descritas para que el agente elija bien.
- Cada sección se ve bien **sin imágenes** y con datos mínimos.
- Props que sirvan como vocabulario claro para el agente: planas, explícitas, con `describe()` útil.
- Catálogo y JSON Schema regenerados y commiteados junto a cada cambio.

## 3. No objetivos

- Tocar el widget, la landing o `@opzy/ui`. Esto es solo la librería de páginas de clientes.
- Tareas 1, 2, 3, 5, 6 y 7 de la Fase 1. En particular: no se implementa el adaptador del LLM ni el SSR del publisher.
- Subida de imágenes por el cliente. `imageId` sigue siendo una referencia opcional sin pipeline de assets (los adjuntos están fuera de alcance en la Fase 1).
- Editor visual, arrastrar y soltar, o cualquier edición de página que no sea por chat.

## 4. Anti objetivos

Cosas que harían fracasar el trabajo aunque técnicamente funcione:

- **Secciones que inventan contenido.** Un testimonio de muestra, un precio de ejemplo o un horario de relleno dentro de un componente viola la regla de hechos (§3.6 de `ALCANCE.md`) y es peor que una sección vacía.
- **Props que el agente no sabe llenar.** Objetos anidados profundos, uniones ambiguas o campos cuyo nombre no dice qué son hacen que el LLM falle la validación y gaste reintentos.
- **Secciones que necesitan imágenes para no verse rotas.** La mayoría de los clientes no va a subir fotos en la Fase 1.
- **JavaScript en las páginas publicadas.** Rompe la Tarea 6 (SSR estático, sin JS salvo el formulario, menos de 100 KB).
- **Cambios incompatibles de esquema.** Un documento ya guardado debe seguir validando.

## 5. Restricciones

| Restricción | De dónde viene |
|---|---|
| El agente solo edita el documento JSON con JSON Patch; el backend valida contra el esquema generado | ADR 0003, §3.5 |
| Nunca editar a mano `backend/apps/pages/schema/`: se genera con `pnpm build:catalog` | §3.5 |
| Un solo renderer: lo que el cliente aprueba es exactamente lo que se publica | §3.7 |
| Regla de hechos: si falta un dato, campo vacío y placeholder neutro | §3.6, `apps/pages/domain/facts.py` |
| Sin JS en lo publicado; presupuesto menor a 100 KB sin imágenes | Tarea 6 |
| Solo variables CSS del tema dentro de las secciones; cambios compatibles; subir `LIBRARY_VERSION` | `packages/sections/README.md` |
| Accesibilidad AA, objetivos táctiles de 44 px, usable con teclado | §6 |
| Vue 3 `<script setup>`, TypeScript estricto, interfaz de props explícita más Zod con `satisfies` | §6, patrón de `hero-split` |
| Primero celular: se ve bien en 360 px y en 1280 px | Tarea 4, §1 |

**La regla de hechos restringe el diseño de props**, y conviene decirlo explícito: `find_unsupported_claims` recorre todos los strings del documento y rechaza cualquier número que no aparezca en los hechos del cliente. Es decir, ninguna sección puede traer números en texto por defecto, y los placeholders no pueden contener dígitos.

## 6. Enfoques considerados

**A · Primitivos primero, secciones por olas** (elegido). Extender el tema, luego cuatro olas: heroes, contenido, confianza, estructura. Cada ola termina en `build:catalog`, una página de muestra y su propio PR. Contra: nada demostrable durante el primer tramo.

**B · Rebanadas verticales, un negocio a la vez.** Construir todas las secciones que necesita una panadería, luego un plomero, luego una clínica. Cada rebanada es una página real temprana. Contra: el tema compartido se descubre de a poco, las primeras secciones se retocan dos o tres veces y `LIBRARY_VERSION` sube en cada rebanada.

**C · Las 13 secciones contra el tema actual, pulir después.** Lo más rápido en amplitud. Contra: es el que falla la aceptación al final, porque "se ve bien en 360 px" depende de primitivos que todavía no existirían; implicaría retocar el CSS de las 13 secciones al cierre.

**Elegido: A**, incorporando lo mejor de B: cada ola cierra con una página real renderizada en el widget, así hay una panadería visible antes de que el catálogo esté completo. C se descarta: el tema es la razón de ser de este trabajo, y dejarlo al final significa hacer las secciones dos veces.

## 7. Decisiones tomadas

### 7.1 Las tres paletas

Decidido con mockups: se aceptan las tres direcciones y el agente elige según el giro del negocio.

| Clave | Dirección | Para qué giro | Rasgos |
|---|---|---|---|
| `default` | **Taller** | Oficios, servicios técnicos, clínicas | Blanco, tinta oscura, sans apretada, radio chico, separación por líneas finas |
| `warm` | **Mercado** | Panaderías, cafés, comercio artesanal | Crema, terracota, serif en títulos, radio generoso, sin sombras |
| `barrio` | **Barrio** (nueva) | Negocios familiares de cara al consumidor | Verde profundo, acento mostaza, serif en títulos, tarjetas con sombra suave |
| `night` | sin cambios | — | Se conserva tal cual por compatibilidad |

Se **evolucionan** `default` y `warm` en lugar de agregar claves nuevas: ya estaban cerca de Taller y Mercado, y mantener las claves evita romper documentos guardados. Cambian valores hexadecimales, no el significado de la clave.

Las claves de paleta y de tipografía reciben `.describe()` para que el catálogo le diga al agente cuándo usar cada una. Hoy `themeSchema` no describe nada.

Esto **no alcanza por sí solo**: `scripts/build-catalog.ts` emite hoy `theme: { palettes: Object.keys(palettes), … }`, es decir solo las claves, así que un `.describe()` en el esquema nunca llegaría al agente. El script pasa a emitir `{ key, description }` por paleta y por tipografía. Cambia la forma de `catalog.json`, que todavía no tiene consumidores (la Tarea 1 no está construida); `page-document.schema.json`, que sí usa el backend para validar, no cambia de forma.

**Verificación de contraste:** cada par tinta/superficie y acento/superficie de las tres paletas debe pasar AA (4.5:1 para texto normal, 3:1 para texto grande). Los tonos de los mockups son punto de partida, no definitivos: el mostaza sobre crema del eyebrow de Barrio probablemente no pasa y hay que oscurecerlo.

### 7.2 Primitivos del tema

Se **agregan** variables; no se cambia el significado de ninguna existente. `--font-display`, `--font-heading` y `--font-body` son abreviaturas `font:` completas y se quedan como están.

- Elevación: `--elevation-sm`, `--elevation-md`. En Taller y Mercado resuelven a `none`; en Barrio a sombras suaves. Así una sección pide elevación sin saber qué paleta está activa.
- Borde: `--border-subtle` (ancho más color). En Taller es una línea fina visible; en Barrio y Mercado es transparente o casi.
- Escala tipográfica para texto que no es titular: `--text-sm`, `--text-base`, `--text-lg`, como tamaños sueltos que se combinan con `--font-body`.
- Ritmo: `--space-2xl`, `--measure` (ancho máximo de línea de lectura), `--page-max` (ancho máximo del contenido de la página).
- Esquina interna: `--radius-inner`, derivada de `--radius`, para tarjetas dentro de secciones.

`themeVars()` sigue siendo la única puerta: devuelve todas las variables y el renderer las aplica en la raíz de la página.

### 7.3 Límite de secciones y páginas de muestra

`pageDocumentSchema` limita `sections` a 12 y **se queda igual**. La aceptación de la Tarea 4 pide "una página de ejemplo con todas las secciones", y con 13 tipos eso no cabría; pero una página con los cuatro heroes apilados tampoco es una página: sería una muestra que no se parece a nada que el agente vaya a construir.

En su lugar, cuatro fixtures que entre todos ejercitan los 13 tipos:

- `sample-page`: un hero (`hero-split`) más las 9 secciones que no son hero. Son 10 secciones, cabe de sobra, y es la página que se revisa a 360 px y 1280 px en las tres paletas.
- `sample-hero-centered`, `sample-hero-full-image`, `sample-hero-minimal`: páginas cortas que validan cada hero restante.

Los cuatro pasan la validación del backend contra el esquema generado. Así se cubre la intención de la aceptación sin cambiar el esquema, que es el cambio más riesgoso de los dos.

### 7.4 Las 10 secciones

Todas con interfaz de props explícita, `satisfies z.ZodType<Props, …>`, y comportamiento definido sin imágenes y con datos mínimos.

| Tipo | Para el agente | Props principales | Sin imágenes / datos mínimos |
|---|---|---|---|
| `hero-centered` | Titular centrado, sin foto. Default cuando el cliente no tiene fotos. | `headline`, `subheadline?`, `cta`, `align` | Es su estado normal; no usa imágenes |
| `hero-full-image` | Foto a sangre con titular encima. Solo si hay foto buena. | `headline`, `subheadline?`, `imageId`, `overlay`, `cta` | Sin `imageId` cae a un fondo de color de marca con el mismo titular |
| `hero-minimal` | Una línea y un botón. Para negocios de un solo servicio. | `headline`, `cta` | Es su estado normal |
| `about` | Quién es el negocio, en sus palabras. | `title`, `body`, `imageId?`, `highlights?` (lista de texto corto) | Sin imagen pasa a una columna con `--measure` |
| `gallery` | Fotos del trabajo o del local. | `title?`, `imageIds`, `layout` | **Sin fotos la sección no se renderiza** (ver abiertos) |
| `testimonials` | Solo testimonios que el cliente proporcionó. | `title?`, `items[{quote, author, role?}]` | Con un solo item se centra; con cero no se renderiza |
| `menu-or-prices` | Lista de productos o servicios con precio opcional. | `title`, `groups[{name?, items[{name, description?, price?}]}]` | Sin precios es una lista limpia; los precios son strings que vienen del cliente |
| `faq` | Preguntas frecuentes, en texto plano. | `title?`, `items[{question, answer}]` | Sin JS: `<details>`/`<summary>` nativos, o lista abierta |
| `map` | Dónde está el negocio y cómo llegar. | `address`, `label?`, `hours?`, `mapsUrl?` | Sin iframe de terceros: dirección, horario y enlace "ver en mapas" |
| `footer` | Cierre de la página: contacto y aviso. | `businessName`, `links?`, `contact?`, `note?` | Siempre renderizable |

Los tres heroes nuevos más `hero-split` comparten la forma de `cta` (`{label, action}` con `action: whatsapp | call | form`) para que el agente no tenga que aprender variantes.

### 7.5 Movimiento

Las referencias son fuertes en animación, pero lo publicado no lleva JavaScript. El movimiento en secciones es **solo CSS**: transiciones en estados interactivos, `@keyframes` discretos y animaciones por scroll donde el navegador las soporte, siempre dentro de `@media (prefers-reduced-motion: no-preference)`. Motion (`motion-v`) queda disponible para el widget en otra tarea, donde nada se publica; aquí no se agrega la dependencia.

### 7.6 Olas y entregas

Cada ola es una rama y un PR, y cierra con `pnpm build:catalog`, los archivos de `backend/apps/pages/schema/` commiteados en el mismo commit, `LIBRARY_VERSION` subido y una página de muestra renderizada en el widget.

| Ola | Contenido | Versión |
|---|---|---|
| 0 | Primitivos del tema, tercera paleta, descripciones en el esquema y en `build-catalog.ts`; `hero-split`, `services-grid` y `contact` adoptan los primitivos | 0.2.0 |
| 1 | `hero-centered`, `hero-full-image`, `hero-minimal` | 0.3.0 |
| 2 | `about`, `gallery`, `menu-or-prices` | 0.4.0 |
| 3 | `testimonials`, `faq` | 0.5.0 |
| 4 | `map`, `footer`, página de muestra con el catálogo completo | 0.6.0 |

### 7.7 Verificación

Por la §7 de `ALCANCE.md`, cada ola debe pasar:

```
cd frontend && pnpm build:catalog && pnpm -r typecheck && pnpm -r build
cd backend && uv run pytest && uv run ruff check . && uv run lint-imports \
  && uv run python manage.py makemigrations --check --dry-run
```

Más, propio de este trabajo:

- Un test que valide la página de muestra contra el esquema generado, para que el acuerdo frontend/backend no se rompa en silencio.
- Revisión visual a 360 px y 1280 px de cada sección nueva en las tres paletas.
- Revisión de cada sección con props mínimos y sin imágenes.
- `uv` y `pnpm` no están en el PATH de la sesión del agente; las corre el humano o CI.

## 8. Qué queda a criterio de quien construye

- Estructura interna del CSS de cada sección, siempre con variables del tema.
- Nombres exactos de las variantes por sección (`layout`, `align`, `overlay`), mientras la forma sea un `z.enum` plano con default.
- Dónde viven los cuatro fixtures de muestra (probablemente junto a `demo-document.ts`, exportados desde el paquete para que el test del backend los lea).
- Si `faq` usa `<details>` nativo o una lista siempre abierta: lo que se vea mejor sin JS.
- Valores finales de los tokens, mientras pasen AA.

## 9. Abiertos que no decide quien construye

1. **`gallery` sin pipeline de imágenes.** Los adjuntos están fuera de alcance en la Fase 1, así que en la práctica ningún cliente podrá subir fotos. La sección se construye igual y no se renderiza sin `imageIds`, lo que significa que el agente nunca la usará en la Fase 1. La alternativa es moverla al final de la ola 2 y dejarla fuera si aprieta el tiempo.
2. **`map` y terceros.** La decisión tomada es no incrustar iframes de Google Maps: peso, privacidad y la regla de "sin JS". Queda dirección más enlace. Si quieres el mapa visible, hace falta decidir proveedor de mosaicos estáticos, y eso es un servicio externo nuevo (§8 de `ALCANCE.md`).
