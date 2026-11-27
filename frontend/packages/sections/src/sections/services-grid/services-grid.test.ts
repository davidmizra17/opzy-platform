import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import ServicesGrid from "./ServicesGrid.vue";
import { servicesGrid } from "./definition";
import { assertSectionContract, sectionSource } from "../../test/section-contract";
import { sourceOf } from "../../test/source";

const minimal = { title: "Lo que hacemos", columns: 3 as const, items: [{ name: "Pan del día" }] };

describe("services-grid", () => {
  it("se ve entera con un solo servicio", () => {
    const wrapper = mount(ServicesGrid, { props: minimal });
    expect(wrapper.findAll("li")).toHaveLength(1);
    expect(wrapper.get("li h3").text()).toBe("Pan del día");
  });

  it("omite la descripción cuando el cliente no la dio", () => {
    const wrapper = mount(ServicesGrid, { props: minimal });
    expect(wrapper.find("li p").exists()).toBe(false);
  });

  it("muestra cada servicio que dio el cliente", () => {
    const wrapper = mount(ServicesGrid, {
      props: { ...minimal, items: [{ name: "Pan" }, { name: "Tortas", description: "Por encargo" }] },
    });
    expect(wrapper.findAll("li")).toHaveLength(2);
    expect(wrapper.get("li:last-child p").text()).toBe("Por encargo");
  });

  it("no deja que una tarjeta se estire cuando es la única", () => {
    // Con una sola tarjeta el grid no debe repartir tres columnas vacías.
    const style = sourceOf("src/sections/services-grid/ServicesGrid.vue");
    expect(style).toMatch(/auto-fit/);
  });

  it("declara el quiebre de texto para descripciones largas", () => {
    const style = sourceOf("src/sections/services-grid/ServicesGrid.vue");
    expect(style).toMatch(/overflow-wrap:\s*anywhere/);
    expect(style).toMatch(/min-width:\s*0/);
  });

  it("cumple el contrato de sección", () => {
    assertSectionContract({
      definition: servicesGrid,
      component: ServicesGrid,
      minimalProps: minimal,
      source: sectionSource("services-grid"),
    });
  });
});
