# @opzy/sections

La librería de secciones es el producto: cada página de cliente se ve tan bien como estas secciones.

El agente nunca escribe HTML ni CSS. Elige secciones de este catálogo y llena sus props con
`update_page`, y el backend valida el resultado contra el esquema generado desde aquí.

## Agregar una sección

1. Crear `src/sections/<tipo>/definition.ts` con `defineSection` (tipo, descripción para el agente, esquema de props).
2. Crear el componente `src/sections/<tipo>/<Nombre>.vue` usando solo las variables CSS del tema.
3. Registrarla en `src/definitions.ts` y en `src/registry.ts`.
4. Escribir `src/sections/<tipo>/<tipo>.test.ts` empezando por `assertSectionContract`.
5. Agregarla a una muestra de `src/fixtures/` si falta cubrir su tipo.
6. Correr `pnpm build:catalog` y commitear también `backend/apps/pages/schema/`.

## El contrato de sección

`src/test/section-contract.ts` sujeta a toda sección a lo mismo:

- Los props mínimos alcanzan de verdad para crearla.
- La descripción le dice al agente cuándo usarla.
- No muestra ningún número que no venga en sus props (regla de hechos).
- No trae JavaScript.
- Su CSS usa solo variables del tema: ni colores ni tamaños de letra escritos a mano.

El CSS se revisa sobre el archivo `.vue`, no sobre el DOM: el `<style>` scoped no llega al markup
renderizado, así que afirmarlo sobre el DOM pasaría siempre.

## Reglas

- Cambios compatibles hacia atrás: agregar variantes o campos opcionales, nunca cambiar el significado de uno existente.
- Subir `LIBRARY_VERSION` en cada cambio de esquema.
- Ningún texto inventado en los componentes: si falta un dato, la sección lo omite o muestra un placeholder neutro.
- Los placeholders no llevan dígitos: la regla de hechos del backend los rechazaría en cada página.
- Toda sección se ve bien sin imágenes y con datos mínimos.

## Tema

`themeVars()` es la única puerta entre el tema y las secciones. Cuatro paletas, cada una con una
descripción que el catálogo le pasa al agente para que elija según el giro del negocio:

| Clave | Dirección | Para qué giro |
|---|---|---|
| `default` | Taller | Oficios, servicios técnicos, clínicas |
| `warm` | Mercado | Panaderías, cafés, comercio artesanal |
| `barrio` | Barrio | Negocios familiares de cara al consumidor |
| `night` | Noche | Negocios nocturnos |

Cada par de color de cada paleta pasa AA; lo comprueba `src/theme.test.ts`.

## Muestras

`src/fixtures/` tiene cuatro páginas de muestra que entre todas usan los trece tipos de sección.
`pnpm build:catalog` las emite como JSON a `backend/apps/pages/schema/fixtures/`, donde
`apps/pages/tests/test_fixtures_validate.py` las valida contra el esquema y contra la regla de hechos.

Cada muestra viaja con los hechos que dio el cliente, porque sin ellos no se puede comprobar que
los números de la página sean honestos.
