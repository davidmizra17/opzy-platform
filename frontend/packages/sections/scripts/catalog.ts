/**
 * Arma el catálogo que lee el agente y el JSON Schema que valida el backend.
 * Vive aparte del script de escritura para poder probarlo.
 */
import { zodToJsonSchema } from "zod-to-json-schema";
import { LIBRARY_VERSION, sectionDefinitions } from "../src/definitions";
import { pageDocumentSchema } from "../src/document";
import { fonts, palettes } from "../src/theme";

export interface ThemeOption {
  key: string;
  description: string;
}

export interface Catalog {
  library: string;
  theme: {
    palettes: ThemeOption[];
    fonts: ThemeOption[];
    radius: string[];
  };
  sections: { type: string; description: string; props: Record<string, unknown> }[];
}

function options(entries: Record<string, { description: string }>): ThemeOption[] {
  return Object.entries(entries).map(([key, value]) => ({ key, description: value.description }));
}

/** Lo que el agente puede usar: tipos, descripciones y campos. */
export function buildCatalog(): Catalog {
  return {
    library: LIBRARY_VERSION,
    theme: {
      palettes: options(palettes),
      fonts: options(fonts),
      radius: ["none", "sm", "md", "lg"],
    },
    sections: sectionDefinitions.map((def) => ({
      type: def.type,
      description: def.description,
      props: zodToJsonSchema(def.props, {
        target: "jsonSchema2019-09",
        $refStrategy: "none",
      }) as Record<string, unknown>,
    })),
  };
}

/** JSON Schema del documento completo, como lo valida el backend. */
export function buildPageSchema(): Record<string, unknown> {
  const { $schema: _ignored, ...pageSchema } = zodToJsonSchema(pageDocumentSchema, {
    target: "jsonSchema2019-09",
    $refStrategy: "none",
  }) as Record<string, unknown>;
  return { $schema: "https://json-schema.org/draft/2020-12/schema", ...pageSchema };
}
