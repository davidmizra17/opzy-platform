import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import MapSection from "./MapSection.vue";
import { map } from "./definition";
import type { MapProps } from "./definition";
import { assertSectionContract, sectionSource } from "../../test/section-contract";

const minimal: MapProps = { address: "Av. Juárez s/n, Col. Centro" };

describe("map", () => {
  it("cumple el contrato de sección", () => {
    assertSectionContract({
      definition: map,
      component: MapSection,
      minimalProps: minimal,
      source: sectionSource("map"),
    });
  });

  it("no incrusta nada de terceros", () => {
    const html = mount(MapSection, { props: minimal }).html();
    expect(html).not.toContain("<iframe");
    expect(html).not.toContain("<script");
    expect(html).not.toMatch(/google|mapbox/i);
  });

  it("muestra la dirección que dio el cliente", () => {
    expect(mount(MapSection, { props: minimal }).text()).toContain("Av. Juárez s/n, Col. Centro");
  });

  it("sin enlace a mapas no deja un botón muerto", () => {
    expect(mount(MapSection, { props: minimal }).find("a").exists()).toBe(false);
  });

  it("con enlace a mapas abre en otra pestaña de forma segura", () => {
    const wrapper = mount(MapSection, {
      props: { ...minimal, mapsUrl: "https://maps.example.com/taller" },
    });
    const link = wrapper.get("a");
    expect(link.attributes("href")).toBe("https://maps.example.com/taller");
    expect(link.attributes("rel")).toContain("noopener");
  });

  it("omite el horario cuando el cliente no lo dio", () => {
    expect(mount(MapSection, { props: minimal }).find(".hours").exists()).toBe(false);
  });
});
