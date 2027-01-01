import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { defineComponent, h } from "vue";
import HeroSplit from "./HeroSplit.vue";
import { heroSplit } from "./definition";
import { assertSectionContract, sectionSource } from "../../test/section-contract";
import type { HeroSplitProps } from "./definition";
import { provideLocale, placeholder, type Locale } from "../../locale";
import { sourceOf } from "../../test/source";

const minimal = {
  variant: "image-right" as const,
  headline: "Panadería Sol",
  cta: { label: "Pedir por WhatsApp", action: "whatsapp" as const },
};

/** Monta la sección dentro de una página que provee el idioma, como hace el renderer. */
function mountInPage(props: HeroSplitProps, locale: Locale = "es") {
  const Page = defineComponent({
    setup() {
      provideLocale(locale);
      return () => h(HeroSplit, props);
    },
  });
  return mount(Page);
}

describe("hero-split", () => {
  it("cae a un placeholder en español cuando el titular viene vacío", () => {
    const wrapper = mountInPage({ ...minimal, headline: "" });
    expect(wrapper.get("h1").text()).toBe(placeholder("headline", "es"));
  });

  it("usa el placeholder en inglés cuando el documento está en inglés", () => {
    const wrapper = mountInPage({ ...minimal, headline: "" }, "en");
    expect(wrapper.get("h1").text()).toBe(placeholder("headline", "en"));
  });

  it("muestra el titular del cliente cuando existe", () => {
    const wrapper = mountInPage(minimal);
    expect(wrapper.get("h1").text()).toBe("Panadería Sol");
  });

  it("omite el subtítulo cuando el cliente no lo dio", () => {
    const wrapper = mountInPage(minimal);
    expect(wrapper.find("p").exists()).toBe(false);
  });

  it("declara el quiebre de texto que evita desbordes con titulares largos", () => {
    // jsdom no mide layout: se verifica la declaración, y los 360 px se revisan a ojo.
    const style = sourceOf("src/sections/hero-split/HeroSplit.vue");
    expect(style).toMatch(/overflow-wrap:\s*anywhere/);
    expect(style).toMatch(/min-width:\s*0/);
  });

  it("cumple el contrato de sección", () => {
    assertSectionContract({
      definition: heroSplit,
      component: HeroSplit,
      minimalProps: minimal,
      source: sectionSource("hero-split"),
    });
  });
});
