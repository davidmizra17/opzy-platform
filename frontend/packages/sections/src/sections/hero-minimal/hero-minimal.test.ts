import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import HeroMinimal from "./HeroMinimal.vue";
import { heroMinimal } from "./definition";
import type { HeroMinimalProps } from "./definition";
import { assertSectionContract, sectionSource } from "../../test/section-contract";

const minimal: HeroMinimalProps = {
  headline: "Clases de guitarra a domicilio",
  cta: { label: "Escríbeme", action: "whatsapp" },
};

describe("hero-minimal", () => {
  it("cumple el contrato de sección", () => {
    assertSectionContract({
      definition: heroMinimal,
      component: HeroMinimal,
      minimalProps: minimal,
      source: sectionSource("hero-minimal"),
    });
  });

  it("es exactamente un titular y un botón", () => {
    const wrapper = mount(HeroMinimal, { props: minimal });
    expect(wrapper.findAll("h1")).toHaveLength(1);
    expect(wrapper.findAll("a")).toHaveLength(1);
    expect(wrapper.findAll("p")).toHaveLength(0);
    expect(wrapper.find("img").exists()).toBe(false);
  });

  it("muestra lo que dio el cliente", () => {
    const wrapper = mount(HeroMinimal, { props: minimal });
    expect(wrapper.get("h1").text()).toBe("Clases de guitarra a domicilio");
    expect(wrapper.get("a").text()).toBe("Escríbeme");
  });

  it("declara el quiebre de texto para titulares largos", () => {
    expect(sectionSource("hero-minimal")).toMatch(/overflow-wrap:\s*anywhere/);
  });
});
