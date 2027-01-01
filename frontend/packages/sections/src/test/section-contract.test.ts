import { describe, expect, it } from "vitest";
import { defineComponent, h } from "vue";
import { z } from "zod";
import { assertSectionContract, sectionSource } from "./section-contract";
import { defineSection } from "../types";
import { heroSplit } from "../sections/hero-split/definition";
import HeroSplit from "../sections/hero-split/HeroSplit.vue";

const minimalHero = {
  variant: "image-right" as const,
  headline: "Panadería Sol",
  cta: { label: "Pedir por WhatsApp", action: "whatsapp" as const },
};

describe("contrato de sección", () => {
  it("lo cumple una sección real", () => {
    expect(() =>
      assertSectionContract({
        definition: heroSplit,
        component: HeroSplit,
        minimalProps: minimalHero,
        source: sectionSource("hero-split"),
      }),
    ).not.toThrow();
  });

  it("rechaza una sección que inventa números", () => {
    const invented = defineSection({
      type: "broken-invented",
      description: "Sección de prueba que inventa un horario que el cliente nunca dio.",
      props: z.object({ title: z.string() }),
    });
    const Component = defineComponent({
      props: { title: { type: String, required: true } },
      setup: (props) => () => h("section", [h("h2", props.title), h("p", "Abrimos 24 horas")]),
    });

    expect(() =>
      assertSectionContract({
        definition: invented,
        component: Component,
        minimalProps: { title: "Taller Rivas" },
        source: "<style scoped>.x { color: var(--color-ink); }</style>",
      }),
    ).toThrow(/24/);
  });

  it("rechaza una sección con colores fuera del tema", () => {
    const hardcoded = defineSection({
      type: "broken-color",
      description: "Sección de prueba con un color escrito a mano en lugar del tema.",
      props: z.object({ title: z.string() }),
    });
    const Component = defineComponent({
      props: { title: { type: String, required: true } },
      setup: (props) => () => h("section", props.title),
    });

    expect(() =>
      assertSectionContract({
        definition: hardcoded,
        component: Component,
        minimalProps: { title: "Taller Rivas" },
        source: "<style scoped>.x { color: #0F766E; }</style>",
      }),
    ).toThrow(/#0F766E/);
  });

  it("rechaza una sección con tamaño de letra fuera de la escala", () => {
    const sized = defineSection({
      type: "broken-size",
      description: "Sección de prueba con un tamaño de letra escrito a mano.",
      props: z.object({ title: z.string() }),
    });
    const Component = defineComponent({
      props: { title: { type: String, required: true } },
      setup: (props) => () => h("section", props.title),
    });

    expect(() =>
      assertSectionContract({
        definition: sized,
        component: Component,
        minimalProps: { title: "Taller Rivas" },
        source: "<style scoped>.x { font-size: 18px; }</style>",
      }),
    ).toThrow(/font-size/);
  });

  it("rechaza una sección sin descripción útil para el agente", () => {
    const vague = defineSection({
      type: "broken-description",
      description: "Una sección.",
      props: z.object({ title: z.string() }),
    });
    const Component = defineComponent({
      props: { title: { type: String, required: true } },
      setup: (props) => () => h("section", props.title),
    });

    expect(() =>
      assertSectionContract({
        definition: vague,
        component: Component,
        minimalProps: { title: "Taller Rivas" },
        source: "<style scoped>.x { color: var(--color-ink); }</style>",
      }),
    ).toThrow(/descripción/);
  });

  it("rechaza props mínimos que el esquema no acepta", () => {
    expect(() =>
      assertSectionContract({
        definition: heroSplit,
        component: HeroSplit,
        minimalProps: { headline: "Sin CTA" },
        source: sectionSource("hero-split"),
      }),
    ).toThrow();
  });
});
