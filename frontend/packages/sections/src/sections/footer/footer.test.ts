import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import Footer from "./Footer.vue";
import { footer } from "./definition";
import type { FooterProps } from "./definition";
import { assertSectionContract, sectionSource } from "../../test/section-contract";

const minimal: FooterProps = { businessName: "Taller Rivas" };

describe("footer", () => {
  it("cumple el contrato de sección", () => {
    assertSectionContract({
      definition: footer,
      component: Footer,
      minimalProps: minimal,
      source: sectionSource("footer"),
    });
  });

  it("se ve entera con solo el nombre del negocio", () => {
    const wrapper = mount(Footer, { props: minimal });
    expect(wrapper.text()).toContain("Taller Rivas");
    expect(wrapper.find("ul").exists()).toBe(false);
    expect(wrapper.find("dl").exists()).toBe(false);
  });

  it("lista los contactos que dio el cliente y omite los demás", () => {
    const wrapper = mount(Footer, {
      props: { ...minimal, contact: { whatsapp: "+52 55 1234 5678" } },
    });
    expect(wrapper.text()).toContain("WhatsApp");
    expect(wrapper.text()).not.toContain("Correo");
  });

  it("dibuja los enlaces que pidió el agente", () => {
    const wrapper = mount(Footer, {
      props: { ...minimal, links: [{ label: "Servicios", href: "#servicios" }] },
    });
    expect(wrapper.findAll("li")).toHaveLength(1);
    expect(wrapper.get("li a").attributes("href")).toBe("#servicios");
  });

  it("muestra el aviso solo si existe", () => {
    expect(mount(Footer, { props: minimal }).find(".note").exists()).toBe(false);
    const withNote = mount(Footer, { props: { ...minimal, note: "Atendemos con cita previa" } });
    expect(withNote.get(".note").text()).toBe("Atendemos con cita previa");
  });
});
