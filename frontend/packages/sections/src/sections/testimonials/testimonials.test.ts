import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import Testimonials from "./Testimonials.vue";
import { testimonials } from "./definition";
import type { TestimonialsProps } from "./definition";
import { assertSectionContract, sectionSource } from "../../test/section-contract";

const minimal: TestimonialsProps = {
  items: [{ quote: "Llegaron el mismo día y dejaron todo limpio.", author: "Doña Carmen" }],
};

describe("testimonials", () => {
  it("cumple el contrato de sección", () => {
    assertSectionContract({
      definition: testimonials,
      component: Testimonials,
      minimalProps: minimal,
      source: sectionSource("testimonials"),
    });
  });

  it("con un solo testimonio se centra en lugar de dejar columnas vacías", () => {
    const wrapper = mount(Testimonials, { props: minimal });
    expect(wrapper.findAll("blockquote")).toHaveLength(1);
    expect(wrapper.get("section").classes()).toContain("single");
  });

  it("siempre dice quién lo dijo", () => {
    const wrapper = mount(Testimonials, { props: minimal });
    expect(wrapper.get("figcaption").text()).toContain("Doña Carmen");
  });

  it("agrega el puesto solo si el cliente lo dio", () => {
    expect(mount(Testimonials, { props: minimal }).find(".role").exists()).toBe(false);
    const withRole = mount(Testimonials, {
      props: { items: [{ ...minimal.items[0]!, role: "Vecina de la colonia" }] },
    });
    expect(withRole.get(".role").text()).toBe("Vecina de la colonia");
  });

  it("el esquema rechaza una sección sin testimonios: el agente nunca debe escribir uno", () => {
    expect(() => testimonials.props.parse({ items: [] })).toThrow();
  });

  it("omite el título cuando el cliente no lo dio", () => {
    expect(mount(Testimonials, { props: minimal }).find("h2").exists()).toBe(false);
  });

  it("dibuja dos testimonios de la misma persona", () => {
    const wrapper = mount(Testimonials, {
      props: {
        items: [
          { quote: "El pan sabe como el de antes.", author: "Luis" },
          { quote: "Siempre llegan a tiempo.", author: "Luis" },
        ],
      },
    });
    expect(wrapper.findAll("blockquote")).toHaveLength(2);
    expect(wrapper.text()).toContain("Siempre llegan a tiempo");
  });
});
