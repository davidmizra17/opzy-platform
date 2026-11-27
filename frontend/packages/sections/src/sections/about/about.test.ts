import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import About from "./About.vue";
import { about } from "./definition";
import type { AboutProps } from "./definition";
import { assertSectionContract, sectionSource } from "../../test/section-contract";

const minimal: AboutProps = {
  title: "Quiénes somos",
  body: "Somos un taller familiar en la colonia Obrera. Trabajamos con lo que el cliente nos cuenta.",
};

describe("about", () => {
  it("cumple el contrato de sección", () => {
    assertSectionContract({
      definition: about,
      component: About,
      minimalProps: minimal,
      source: sectionSource("about"),
    });
  });

  it("sin foto queda en una sola columna", () => {
    const wrapper = mount(About, { props: minimal });
    expect(wrapper.find("img").exists()).toBe(false);
    expect(wrapper.get("section").classes()).toContain("no-image");
  });

  it("con foto deja espacio para la foto", () => {
    const wrapper = mount(About, { props: { ...minimal, imageId: "asset-7" } });
    expect(wrapper.get("section").classes()).not.toContain("no-image");
    expect(wrapper.get("[data-image]").attributes("data-image")).toBe("asset-7");
  });

  it("no dibuja una lista vacía cuando no hay destacados", () => {
    expect(mount(About, { props: minimal }).find("ul").exists()).toBe(false);
  });

  it("lista los destacados que dio el cliente", () => {
    const wrapper = mount(About, {
      props: { ...minimal, highlights: ["Taller familiar", "Atención en el día"] },
    });
    expect(wrapper.findAll("li")).toHaveLength(2);
  });

  it("limita el ancho de lectura del texto", () => {
    expect(sectionSource("about")).toMatch(/max-width:\s*var\(--measure\)/);
  });
});
