import { describe, expect, it } from "vitest";
import { PLACEHOLDER_KEYS, placeholder } from "./locale";

describe("copias de placeholder", () => {
  it("nunca contienen un dígito, en ningún idioma", () => {
    // La regla de hechos rechaza cualquier número que el cliente no dio:
    // un dígito en un placeholder reprobaría la validación en cada página.
    for (const locale of ["es", "en"] as const) {
      for (const key of PLACEHOLDER_KEYS) {
        expect(placeholder(key, locale), `${locale}/${key}`).not.toMatch(/\d/);
      }
    }
  });

  it("trae una copia distinta por idioma", () => {
    for (const key of PLACEHOLDER_KEYS) {
      expect(placeholder(key, "es")).not.toBe(placeholder(key, "en"));
    }
  });

  it("usa español cuando no se indica idioma", () => {
    expect(placeholder("headline")).toBe(placeholder("headline", "es"));
  });
});
