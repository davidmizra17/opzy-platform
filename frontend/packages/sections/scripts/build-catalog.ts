/**
 * Genera, desde las definiciones de secciones:
 *  - dist/catalog.json: lo que el agente puede usar (tipos, descripciones, campos).
 *  - dist/page-document.schema.json: JSON Schema del documento completo.
 * Y copia ambos a backend/apps/pages/schema/, donde el backend valida cada cambio.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { buildCatalog, buildPageSchema } from "./catalog";
import { sampleFixtures } from "../src/fixtures";

const here = dirname(fileURLToPath(import.meta.url));
const distDir = resolve(here, "../dist");
const backendDir = resolve(here, "../../../../backend/apps/pages/schema");

const catalog = buildCatalog();
const pageSchema = buildPageSchema();

for (const dir of [distDir, backendDir]) {
  mkdirSync(dir, { recursive: true });
  writeFileSync(resolve(dir, "catalog.json"), JSON.stringify(catalog, null, 2) + "\n");
  writeFileSync(resolve(dir, "page-document.schema.json"), JSON.stringify(pageSchema, null, 2) + "\n");

  // Muestras: el documento y los hechos del cliente, separados, para que el
  // backend pueda validar cada documento contra el esquema sin envolturas.
  const documents = resolve(dir, "fixtures/documents");
  const facts = resolve(dir, "fixtures/facts");
  mkdirSync(documents, { recursive: true });
  mkdirSync(facts, { recursive: true });
  for (const fixture of sampleFixtures) {
    writeFileSync(resolve(documents, `${fixture.name}.json`), JSON.stringify(fixture.document, null, 2) + "\n");
    writeFileSync(resolve(facts, `${fixture.name}.json`), JSON.stringify(fixture.clientFacts, null, 2) + "\n");
  }
}

console.log(
  `Catálogo ${catalog.library}: ${catalog.sections.length} secciones, ${catalog.theme.palettes.length} paletas, ${sampleFixtures.length} muestras -> dist/ y backend/apps/pages/schema/`,
);
