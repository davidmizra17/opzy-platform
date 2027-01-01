import { describe, expect, it } from "vitest";
import { contrastRatio } from "./test/contrast";
import { fonts, palettes, themeVars, type Theme } from "./theme";

/** Variables que toda sección puede usar. Si una falta, las secciones se rompen en silencio. */
const DOCUMENTED_VARS = [
  "--color-brand",
  "--color-on-brand",
  "--color-accent",
  "--color-on-accent",
  "--color-ink",
  "--color-ink-soft",
  "--color-surface",
  "--color-surface-muted",
  "--border-subtle",
  "--elevation-sm",
  "--elevation-md",
  "--scrim-soft",
  "--scrim-strong",
  "--font-display",
  "--font-heading",
  "--font-body",
  "--text-sm",
  "--text-base",
  "--text-lg",
  "--radius",
  "--radius-inner",
  "--space-xs",
  "--space-sm",
  "--space-md",
  "--space-lg",
  "--space-xl",
  "--space-2xl",
  "--measure",
  "--page-max",
] as const;

describe.each(Object.entries(palettes))("paleta %s", (_key, p) => {
  it("ink sobre surface pasa AA para texto normal", () => {
    expect(contrastRatio(p.ink, p.surface)).toBeGreaterThanOrEqual(4.5);
  });

  it("inkSoft sobre surface pasa AA para texto normal", () => {
    expect(contrastRatio(p.inkSoft, p.surface)).toBeGreaterThanOrEqual(4.5);
  });

  it("ink sobre surfaceMuted pasa AA para texto normal", () => {
    expect(contrastRatio(p.ink, p.surfaceMuted)).toBeGreaterThanOrEqual(4.5);
  });

  it("onBrand sobre brand pasa AA para texto normal", () => {
    expect(contrastRatio(p.onBrand, p.brand)).toBeGreaterThanOrEqual(4.5);
  });

  it("onAccent sobre accent pasa AA para texto normal", () => {
    expect(contrastRatio(p.onAccent, p.accent)).toBeGreaterThanOrEqual(4.5);
  });
});

describe.each(Object.keys(palettes) as Theme["palette"][])("velo sobre foto en %s", (palette) => {
  /** El peor caso es una foto blanca o negra debajo del velo. */
  const blend = (rgba: string, photo: number) => {
    const [r = 0, g = 0, b = 0, a = 0] = rgba.match(/[\d.]+/g)!.map(Number);
    const mix = (c: number) => Math.round(a * c + (1 - a) * photo);
    return `#${[r, g, b].map((c) => mix(c).toString(16).padStart(2, "0")).join("")}`;
  };

  it.each(["--scrim-soft", "--scrim-strong"])("el texto sobre %s pasa AA", (name) => {
    const vars = themeVars({ palette, font: "default", radius: "md" });
    for (const photo of [0, 255]) {
      const background = blend(vars[name]!, photo);
      expect(contrastRatio(palettes[palette].surface, background)).toBeGreaterThanOrEqual(4.5);
    }
  });
});

describe("bordes", () => {
  // menu-or-prices, faq, contact, map y footer separan con --border-subtle.
  // Un borde transparente les quita la separación en esa paleta.
  it.each(Object.entries(palettes))("la paleta %s tiene un borde visible", (_key, p) => {
    expect(p.border).not.toBe("transparent");
    expect(contrastRatio(p.border, p.surface)).toBeGreaterThan(1.1);
  });
});

describe("themeVars", () => {
  it.each(Object.keys(palettes))("emite todas las variables documentadas con la paleta %s", (palette) => {
    const theme = { palette, font: "default", radius: "md" } as Theme;
    const vars = themeVars(theme);
    for (const name of DOCUMENTED_VARS) {
      expect(vars[name], `falta ${name}`).toBeTruthy();
    }
  });

  it("deriva --radius-inner de --radius y mantiene none en none", () => {
    const none = themeVars({ palette: "default", font: "default", radius: "none" } as Theme);
    expect(none["--radius"]).toBe("0");
    expect(none["--radius-inner"]).toBe("0");

    const lg = themeVars({ palette: "default", font: "default", radius: "lg" } as Theme);
    expect(lg["--radius-inner"]).not.toBe(lg["--radius"]);
  });
});

describe("guía para el agente", () => {
  it.each(Object.entries(palettes))("la paleta %s describe para qué giro sirve", (_key, p) => {
    expect(p.description.length).toBeGreaterThan(20);
  });

  it.each(Object.entries(fonts))("la tipografía %s trae descripción", (_key, f) => {
    expect(f.description.length).toBeGreaterThan(20);
  });
});
