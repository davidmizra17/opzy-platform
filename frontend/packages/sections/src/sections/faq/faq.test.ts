import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import Faq from "./Faq.vue";
import { faq } from "./definition";
import type { FaqProps } from "./definition";
import { assertSectionContract, sectionSource } from "../../test/section-contract";

const minimal: FaqProps = {
  items: [{ question: "¿Hacen entregas?", answer: "Sí, en la colonia y las de al lado." }],
};

describe("faq", () => {
  it("cumple el contrato de sección", () => {
    assertSectionContract({
      definition: faq,
      component: Faq,
      minimalProps: minimal,
      source: sectionSource("faq"),
    });
  });

  it("funciona sin JavaScript: usa details y summary nativos", () => {
    const wrapper = mount(Faq, { props: minimal });
    expect(wrapper.findAll("details")).toHaveLength(1);
    expect(wrapper.get("summary").text()).toBe("¿Hacen entregas?");
    expect(wrapper.html()).not.toMatch(/onclick|@click/i);
  });

  it("deja la primera pregunta abierta y las demás cerradas", () => {
    const wrapper = mount(Faq, {
      props: {
        items: [
          { question: "¿Hacen entregas?", answer: "Sí." },
          { question: "¿Aceptan tarjeta?", answer: "Sí." },
        ],
      },
    });
    const items = wrapper.findAll("details");
    expect(items[0]!.attributes("open")).toBeDefined();
    expect(items[1]!.attributes("open")).toBeUndefined();
  });

  it("se ve entera con una sola pregunta", () => {
    expect(mount(Faq, { props: minimal }).findAll("details")).toHaveLength(1);
  });

  it("el esquema exige al menos una pregunta", () => {
    expect(() => faq.props.parse({ items: [] })).toThrow();
  });
});
