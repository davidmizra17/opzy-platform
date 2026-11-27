import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import HeroFullImage from "./HeroFullImage.vue";
import { heroFullImage } from "./definition";
import type { HeroFullImageProps } from "./definition";
import { assertSectionContract, sectionSource } from "../../test/section-contract";

const minimal: HeroFullImageProps = {
  overlay: "soft",
  headline: "Salón Aurora",
  cta: { label: "Agendar cita", action: "whatsapp" },
};

describe("hero-full-image", () => {
  it("cumple el contrato de sección", () => {
    assertSectionContract({
      definition: heroFullImage,
      component: HeroFullImage,
      minimalProps: minimal,
      source: sectionSource("hero-full-image"),
    });
  });

  it("sin foto cae a un bloque de color de marca, no a un hueco", () => {
    const wrapper = mount(HeroFullImage, { props: minimal });
    expect(wrapper.find("img").exists()).toBe(false);
    expect(wrapper.get("section").classes()).toContain("no-image");
    expect(wrapper.get("h1").text()).toBe("Salón Aurora");
  });

  it("con foto la usa de fondo y mantiene el titular", () => {
    const wrapper = mount(HeroFullImage, { props: { ...minimal, imageId: "asset-1" } });
    expect(wrapper.get("section").classes()).not.toContain("no-image");
    expect(wrapper.get("section").attributes("data-image")).toBe("asset-1");
    expect(wrapper.get("h1").text()).toBe("Salón Aurora");
  });

  it("aplica el velo que pide el agente", () => {
    expect(mount(HeroFullImage, { props: { ...minimal, overlay: "strong", imageId: "a" } })
      .get("section").classes()).toContain("overlay-strong");
    expect(mount(HeroFullImage, { props: { ...minimal, overlay: "none", imageId: "a" } })
      .get("section").classes()).toContain("overlay-none");
  });

  it("declara el quiebre de texto para titulares largos", () => {
    expect(sectionSource("hero-full-image")).toMatch(/overflow-wrap:\s*anywhere/);
  });
});
