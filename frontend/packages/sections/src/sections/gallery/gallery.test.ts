import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import Gallery from "./Gallery.vue";
import { gallery } from "./definition";
import type { GalleryProps } from "./definition";
import { assertSectionContract, sectionSource } from "../../test/section-contract";

const minimal: GalleryProps = { layout: "grid", imageIds: ["asset-1", "asset-2"] };

describe("gallery", () => {
  it("cumple el contrato de sección", () => {
    assertSectionContract({
      definition: gallery,
      component: Gallery,
      minimalProps: minimal,
      source: sectionSource("gallery"),
    });
  });

  it("dibuja un hueco por cada foto del cliente", () => {
    expect(mount(Gallery, { props: minimal }).findAll("[data-image]")).toHaveLength(2);
  });

  it("sin fotos no se dibuja nada, ni un marco vacío", () => {
    const wrapper = mount(Gallery, { props: { ...minimal, imageIds: [] } });
    expect(wrapper.find("section").exists()).toBe(false);
  });

  it("el esquema exige al menos una foto", () => {
    expect(() => gallery.props.parse({ layout: "grid", imageIds: [] })).toThrow();
  });

  it("omite el título cuando el cliente no lo dio", () => {
    expect(mount(Gallery, { props: minimal }).find("h2").exists()).toBe(false);
  });

  it("respeta el acomodo que pide el agente", () => {
    expect(mount(Gallery, { props: { ...minimal, layout: "strip" } }).get("section").classes()).toContain("strip");
  });

  it("deja las fotos en una proporción fija para que no salten", () => {
    expect(sectionSource("gallery")).toMatch(/aspect-ratio/);
  });
});
