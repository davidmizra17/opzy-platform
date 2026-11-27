import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { defineComponent, h } from "vue";
import HeroCentered from "./HeroCentered.vue";
import { heroCentered } from "./definition";
import type { HeroCenteredProps } from "./definition";
import { placeholder, provideLocale, type Locale } from "../../locale";
import { assertSectionContract, sectionSource } from "../../test/section-contract";

const minimal: HeroCenteredProps = {
  align: "center",
  headline: "Plomería Rivas, fugas y destapes",
  cta: { label: "Llamar ahora", action: "call" },
};

function mountInPage(props: HeroCenteredProps, locale: Locale = "es") {
  const Page = defineComponent({
    setup() {
      provideLocale(locale);
      return () => h(HeroCentered, props);
    },
  });
  return mount(Page);
}

describe("hero-centered", () => {
  it("cumple el contrato de sección", () => {
    assertSectionContract({
      definition: heroCentered,
      component: HeroCentered,
      minimalProps: minimal,
      source: sectionSource("hero-centered"),
    });
  });

  it("no usa imágenes: es la sección para clientes que no tienen fotos", () => {
    const wrapper = mountInPage(minimal);
    expect(wrapper.find("img").exists()).toBe(false);
    expect(wrapper.html()).not.toContain("data-image");
  });

  it("muestra el titular del cliente y su botón", () => {
    const wrapper = mountInPage(minimal);
    expect(wrapper.get("h1").text()).toBe("Plomería Rivas, fugas y destapes");
    expect(wrapper.get("a").text()).toBe("Llamar ahora");
  });

  it("cae al placeholder del idioma cuando el titular viene vacío", () => {
    expect(mountInPage({ ...minimal, headline: "" }).get("h1").text()).toBe(
      placeholder("headline", "es"),
    );
    expect(mountInPage({ ...minimal, headline: "" }, "en").get("h1").text()).toBe(
      placeholder("headline", "en"),
    );
  });

  it("omite el subtítulo cuando el cliente no lo dio", () => {
    expect(mountInPage(minimal).find("p").exists()).toBe(false);
  });

  it("alinea a la izquierda cuando se le pide", () => {
    const wrapper = mountInPage({ ...minimal, align: "left" });
    expect(wrapper.get("section").classes()).toContain("left");
  });

  it("declara el quiebre de texto para titulares largos", () => {
    const style = sourceOf();
    expect(style).toMatch(/overflow-wrap:\s*anywhere/);
  });
});

function sourceOf(): string {
  return sectionSource("hero-centered");
}
