import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import Contact from "./Contact.vue";
import { contact } from "./definition";
import { assertSectionContract, sectionSource } from "../../test/section-contract";

describe("contact", () => {
  it("muestra solo los datos que dio el cliente", () => {
    const wrapper = mount(Contact, {
      props: { title: "Contáctanos", whatsapp: "+52 55 1234 5678" },
    });
    expect(wrapper.text()).toContain("WhatsApp");
    expect(wrapper.text()).not.toContain("Teléfono");
    expect(wrapper.text()).not.toContain("Dirección");
    expect(wrapper.text()).not.toContain("Horario");
  });

  it("se ve entera cuando solo hay título", () => {
    const wrapper = mount(Contact, { props: { title: "Contáctanos" } });
    expect(wrapper.get("h2").text()).toBe("Contáctanos");
    expect(wrapper.findAll("dt")).toHaveLength(0);
  });

  it("lista los cuatro datos cuando están todos", () => {
    const wrapper = mount(Contact, {
      props: {
        title: "Contáctanos",
        whatsapp: "+52 55 1234 5678",
        phone: "55 8765 4321",
        address: "Av. Siempre Viva s/n",
        hours: "Lunes a sábado, de nueve a seis",
      },
    });
    expect(wrapper.findAll("dt")).toHaveLength(4);
  });

  it("cumple el contrato de sección", () => {
    assertSectionContract({
      definition: contact,
      component: Contact,
      minimalProps: { title: "Contáctanos" },
      source: sectionSource("contact"),
    });
  });
});
