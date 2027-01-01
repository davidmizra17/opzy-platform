# Alcance del proyecto · OPZY Platform

Documento para el agente de desarrollo. Léelo completo antes de escribir código. Si algo aquí contradice el código, avisa antes de cambiar cualquiera de los dos.

## 1. Qué es OPZY

OPZY ayuda a pequeñas y medianas empresas de Latinoamérica a resolver cuellos de botella y a conseguir clientes. La promesa es **simplicidad y velocidad**: el cliente describe su problema con sus palabras y sale con un siguiente paso claro y con precio.

El producto tiene dos piezas públicas:

1. **Landing page** de OPZY. Lleva al widget.
2. **Widget de intake**: un chat donde un agente de IA entiende qué necesita el cliente y lo clasifica en una de tres rutas:
   - **Construir** (`build`): quiere algo nuevo, normalmente una landing page para conseguir clientes. El agente construye la página **por chat** y el cliente la ve en vivo, la ajusta hablando, la aprueba, paga y se publica.
   - **Resolver** (`solve`): tiene un problema en un proceso existente. Por ahora pasa a una persona.
   - **Otro** (`other`): fuera de alcance o poco claro. Respuesta amable y, si aplica, una persona.

Usuarios: dueños de pymes, mayormente desde el celular, en español primero. Conexiones lentas y Android de gama media son el caso normal.

## 2. Alcance de este encargo: Fase 1

Entregar el ciclo completo de la ruta **construir**: un cliente real entra a la landing, conversa con el agente, confirma su resumen, ve su página tomar forma en vivo, la ajusta por chat, paga el anticipo y la página queda publicada en un subdominio.

### Dentro del alcance
- Agente de triage conectado a un LLM, con respuestas en streaming al widget.
- Confirmación del resumen del problema por el cliente antes de enrutar.
- Edición de la página por chat sobre el documento JSON, con vista previa en vivo.
- Deshacer y volver a versiones anteriores.
- Ampliar la librería de secciones (ver tarea 4).
- Oferta de paquete, checkout alojado del proveedor de pagos y confirmación por webhook.
- Publicación a HTML estático en S3 + CloudFront bajo un subdominio de OPZY.
- Registro de eventos de todo el recorrido.
- Infraestructura como código para staging y producción.

### Fuera del alcance (no construir)
- Portal del cliente, login por enlace mágico y dominios propios (Fase 2).
- CRM para clientes y su aprovisionamiento (Fase 3).
- Back office, CRM interno y dashboards (Fase 4). En Fase 1 el equipo usa el admin de Django.
- Automatizar la ruta "resolver": solo se escala a una persona.
- Que el agente escriba HTML, CSS o código. Nunca.
- Notas de voz, archivos adjuntos y WhatsApp: opcionales, solo si sobra tiempo y sin bloquear lo demás.

## 3. Arquitectura y reglas no negociables

Las decisiones están en `docs/adr/`. Resumen:

1. **Monorepo** (`ADR 0001`): `backend/` (Django), `frontend/` (pnpm: apps y paquetes), `publisher/`, `infra/`.
2. **Monolito modular** (`ADR 0002`): una app Django por módulo. Cada app expone su API interna en `services.py`; ninguna importa los modelos de otra. `uv run lint-imports` debe pasar siempre. No crear microservicios.
3. **Arquitectura limpia solo en `pages` y `triage`**: `domain/` (Python puro, sin Django), `application/` (casos de uso y puertos), `infrastructure/` (modelos, repositorios, adaptadores), `interfaces/` (vistas, herramientas del agente, tareas). El resto de los módulos usa Django directo.
4. **Todo cambio de estado pasa por un caso de uso.** Vistas, tareas de Celery, herramientas del agente y acciones del admin llaman al caso de uso; nunca modifican el modelo directamente.
5. **Documento de página** (`ADR 0003`):
   - El agente solo edita un documento JSON mediante la herramienta `update_page` (operaciones JSON Patch).
   - El backend aplica, valida contra `backend/apps/pages/schema/page-document.schema.json` y guarda una versión nueva e inmutable.
   - Si la validación falla, el error vuelve al agente para que corrija antes de que el cliente vea nada.
   - El esquema **se genera** desde `frontend/packages/sections` con `pnpm build:catalog`. Nunca editar a mano los archivos de `schema/`.
6. **Regla de hechos**: el texto de la página sale solo de datos que dio el cliente. Si falta un dato, el campo queda vacío y se ve un placeholder. Nunca inventar horarios, precios, años, testimonios, credenciales ni reseñas. `apps/pages/domain/facts.py` hace una primera verificación; mejórala, no la quites.
7. **Un solo renderer**: el widget y el publisher dibujan con `@opzy/renderer` y las mismas secciones. Lo que el cliente aprueba es exactamente lo que se publica.
8. **Servicios externos detrás de puertos**: LLM (`triage/application/ports.py`), pagos (`billing/ports.py`), almacenamiento. La lógica de negocio no importa SDKs de proveedores.
9. **Eventos desde el día uno**: toda acción relevante se registra con `apps.tracking.services.record`. Solo nombres del catálogo en `apps/tracking/catalog.py`; si necesitas uno nuevo, agrégalo ahí.
10. **Límites de uso**: turnos de agente por conversación y conversaciones por visitante por día (ver `.env.example`). No quitarlos.

## 4. Estado actual

Ya existe y funciona (19 tests en verde):
- Sesiones de visitante (`POST /api/v1/public/visitors`) y autenticación `Authorization: Visitor <token>`.
- Recepción de eventos por lotes (`POST /api/v1/public/events`).
- Inicio de conversación y envío de mensajes del cliente, con límites.
- Casos de uso de páginas: crear, actualizar con JSON Patch (esquema, regla de hechos y control de versión) y revertir.
- Reglas de enrutamiento puras en `triage/domain/problem_record.py`.
- Definición de la herramienta `update_page`.
- Librería con 3 secciones (`hero-split`, `services-grid`, `contact`), 3 paletas, 2 tipografías, carga diferida.
- Widget con chat simulado y vista previa (celular/escritorio) de un documento de ejemplo.
- Publisher: solo valida documentos.

Los puntos pendientes están marcados con `TODO(fase-1)` en el código.

## 5. Tareas, en orden

Cada tarea termina con tests y con todos los checks en verde (sección 7). Una tarea por rama y pull request.

1. **Adaptador del LLM y turno del agente**
   - Implementar `LlmClient` para el proveedor configurado en `LLM_PROVIDER`.
   - Caso de uso `run_agent_turn` en `triage/application`: carga historial y registro del problema, llama al LLM con el catálogo y las herramientas (`update_problem_record`, `confirm_summary`, `update_page`, `escalate_to_human`), ejecuta las herramientas a través de los casos de uso y reintenta hasta 3 veces si una herramienta devuelve error de validación.
   - Ejecutarlo como tarea de Celery al recibir un mensaje del cliente.
   - Persistir cada versión del registro en `ProblemRecordModel`.
   - Tests con `FakeLlmClient`; ningún test llama a un LLM real.
   - *Aceptación*: una conversación de prueba produce un registro confirmado, una ruta y, en la ruta construir, una página con al menos un hero válido.

2. **Streaming al widget**
   - Endpoint SSE `GET /api/v1/public/conversations/{id}/stream` que emite: texto del agente por partes, cambios de estado (`summary_ready`, `route_assigned`) y `page_updated` con la versión nueva.
   - *Aceptación*: el widget muestra la respuesta mientras se genera y redibuja la página al recibir `page_updated`.

3. **Widget conectado de verdad**
   - Reemplazar el chat simulado: sesión, conversación, envío de mensajes y lectura del stream, usando `@opzy/api-client` generado desde el OpenAPI.
   - Tarjeta de resumen con "Sí, eso es" y "No del todo".
   - Vista previa dentro de un `iframe` para aislar estilos; selector celular/escritorio; botón de deshacer que llama a `revert`.
   - Enlace "Hablar con una persona" siempre visible.
   - Envío de eventos en lotes cada pocos segundos y al ocultar la página.
   - *Aceptación*: flujo completo en local contra el backend, usable en un viewport de 360 px.

4. **Librería de secciones**
   - Agregar: `about`, `gallery`, `testimonials` (solo testimonios que el cliente proporcione), `menu-or-prices`, `faq`, `map`, `footer`, y al menos 3 heroes más (`hero-centered`, `hero-full-image`, `hero-minimal`).
   - Seguir `frontend/packages/sections/README.md`: interfaz explícita de props, esquema Zod con `satisfies`, solo variables CSS del tema, cambios compatibles y subir `LIBRARY_VERSION`.
   - Cada sección debe verse bien sin imágenes y con datos mínimos.
   - Correr `pnpm build:catalog` y commitear los archivos generados en `backend/apps/pages/schema/`.
   - *Aceptación*: una página de ejemplo con todas las secciones pasa la validación del backend y se ve bien en 360 px y 1280 px.

5. **Paquetes y pagos**
   - Datos iniciales de `Package` (fixture o migración de datos).
   - Adaptador del proveedor de pagos detrás de `PaymentProvider`; `POST /api/v1/public/checkout-sessions`; webhook con firma verificada, idempotente, que solo él marca el pago como exitoso.
   - Al confirmarse el pago, la página pasa a `approved` y se encola la publicación.
   - *Aceptación*: tests del webhook (firma inválida, repetido, exitoso, fallido).

6. **Publisher**
   - Build SSR con Vite de `@opzy/renderer` y `@opzy/sections`; `renderToString`; HTML con `pageShell` y el CSS de las secciones usadas; sin JavaScript salvo el formulario si existe.
   - Subida a `s3://$PUBLISH_BUCKET/sites/<subdominio>/v<versión>/` y actualización del puntero de la versión publicada.
   - Ejecutarlo desde el backend como tarea (contenedor o proceso Node) al aprobar.
   - *Aceptación*: el documento de ejemplo genera un sitio estático de menos de 100 KB sin imágenes, y lo publicado coincide visualmente con la vista previa.

7. **Infraestructura**
   - Terraform o CDK en `infra/`: ECS Fargate (api, worker, scheduler desde una imagen), RDS, ElastiCache, S3 + CloudFront (apps y sitios publicados con comodín de subdominio), Secrets Manager. Entornos `staging` y `production` idénticos.
   - Deploy desde GitHub Actions al hacer merge en `main` (staging) y por tag (producción).
   - *Aceptación*: `staging` levanta desde cero con un solo comando documentado.

8. **Landing**
   - Página de OPZY en español con la propuesta de valor y el widget embebido. Rápida en celular.

## 6. Convenciones

- Idioma: código, nombres y commits en inglés; textos de interfaz, comentarios explicativos y documentación en español.
- Python 3.12, `ruff`, tipado en todas las funciones nuevas. Frontend en TypeScript estricto y Vue 3 con `<script setup>`.
- Modelos con `BaseModel` (UUID y marcas de tiempo) salvo razón documentada.
- Migraciones generadas, nunca editadas a mano después de mergear.
- Secretos solo por variables de entorno. Nunca commitear `.env`.
- Accesibilidad: contraste AA, objetivos táctiles de 44 px, todo usable con teclado.

## 7. Definición de terminado

Una tarea está terminada cuando:

- `cd backend && uv run pytest && uv run ruff check . && uv run lint-imports && uv run python manage.py makemigrations --check --dry-run` pasa.
- `cd frontend && pnpm build:catalog && pnpm -r typecheck && pnpm -r build` pasa.
- Hay tests del comportamiento nuevo, incluidos los casos de error.
- Si cambió el esquema de secciones, los archivos de `backend/apps/pages/schema/` están actualizados en el mismo commit.
- La documentación afectada (README, ADR, este archivo) está al día.

## 8. Cuándo detenerse y preguntar

Pregunta antes de:
- Cambiar una regla de la sección 3 o una decisión de `docs/adr/`.
- Agregar una dependencia pesada o un servicio externo nuevo.
- Elegir proveedor de pagos o de LLM si no están en `.env`.
- Cualquier cosa que toque dinero real, datos de clientes reales o el entorno de producción.

Decisiones abiertas que no debes tomar solo: precios de los paquetes, rondas de cambios incluidas, proveedor de pagos y plataforma de CRM de la Fase 3.

## 9. Comandos

```bash
# Servicios locales
cp .env.example .env
docker compose up -d db redis

# Backend
cd backend
uv sync
uv run python manage.py migrate
uv run python manage.py runserver

# Frontend
cd frontend
corepack enable
pnpm install
pnpm build:catalog
pnpm dev:widget        # http://localhost:5173
pnpm --filter @opzy/api-client generate   # con el backend corriendo
```
