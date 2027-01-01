import { describe, expect, it } from "vitest";
import { sampleFixtures } from "./index";
import { pageDocumentSchema } from "../document";
import { sectionDefinitions } from "../definitions";

describe("muestras", () => {
  it.each(sampleFixtures.map((f) => [f.name, f] as const))(
    "%s valida contra el esquema del documento",
    (_name, fixture) => {
      expect(() => pageDocumentSchema.parse(fixture.document)).not.toThrow();
    },
  );

  it("entre todas usan los trece tipos de sección", () => {
    const used = new Set(
      sampleFixtures.flatMap((f) => f.document.sections.map((section) => section.type)),
    );
    const available = sectionDefinitions.map((def) => def.type);
    expect([...used].sort()).toEqual([...available].sort());
  });

  it("no traen ningún número que el cliente no haya dado", () => {
    // Misma regla que apps/pages/domain/facts.py, para fallar aquí antes que allá.
    for (const fixture of sampleFixtures) {
      const known = new Set(
        fixture.clientFacts.flatMap((fact) => fact.match(/\d+(?:[.,:]\d+)*/g) ?? []),
      );
      // Solo cadenas, igual que _strings en facts.py: un columns: 3 no es un hecho.
      const strings: string[] = [];
      const walk = (node: unknown): void => {
        if (typeof node === "string") strings.push(node);
        else if (Array.isArray(node)) node.forEach(walk);
        else if (node && typeof node === "object") Object.values(node).forEach(walk);
      };
      walk(fixture.document.sections);
      const found = strings.flatMap((text) => text.match(/\d+(?:[.,:]\d+)*/g) ?? []);
      const unsupported = found.filter((number) => !known.has(number));
      expect(unsupported, `${fixture.name} muestra números que el cliente no dio`).toEqual([]);
    }
  });
});
