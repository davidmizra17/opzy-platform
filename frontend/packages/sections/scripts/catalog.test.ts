import { describe, expect, it } from "vitest";
import { buildCatalog } from "./catalog";
import { fonts, palettes, themeSchema } from "../src/theme";

describe("catálogo del agente", () => {
  const catalog = buildCatalog();

  it("describe cada paleta, no solo su clave", () => {
    expect(catalog.theme.palettes.map((p) => p.key)).toEqual(Object.keys(palettes));
    for (const palette of catalog.theme.palettes) {
      expect(palette.description.length, `paleta ${palette.key} sin descripción`).toBeGreaterThan(20);
    }
  });

  it("describe cada tipografía, no solo su clave", () => {
    expect(catalog.theme.fonts.map((f) => f.key)).toEqual(Object.keys(fonts));
    for (const font of catalog.theme.fonts) {
      expect(font.description.length, `tipografía ${font.key} sin descripción`).toBeGreaterThan(20);
    }
  });

  it("sigue publicando los radios disponibles", () => {
    expect(catalog.theme.radius).toEqual(["none", "sm", "md", "lg"]);
  });

  it("publica cada sección con su tipo, descripción y esquema de props", () => {
    expect(catalog.sections.length).toBeGreaterThan(0);
    for (const section of catalog.sections) {
      expect(section.type).toBeTruthy();
      expect(section.description.length).toBeGreaterThan(20);
      expect(section.props).toHaveProperty("properties");
    }
  });
});

describe("esquema del documento", () => {
  it("la guía de paletas viaja también en el JSON Schema", () => {
    const description = themeSchema.shape.palette.description ?? "";
    for (const key of Object.keys(palettes)) {
      expect(description, `la guía no menciona ${key}`).toContain(key);
    }
  });

  it("la guía de tipografías viaja también en el JSON Schema", () => {
    const description = themeSchema.shape.font.description ?? "";
    for (const key of Object.keys(fonts)) {
      expect(description, `la guía no menciona ${key}`).toContain(key);
    }
  });
});
