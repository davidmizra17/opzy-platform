import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import MenuOrPrices from "./MenuOrPrices.vue";
import { menuOrPrices } from "./definition";
import type { MenuOrPricesProps } from "./definition";
import { assertSectionContract, sectionSource } from "../../test/section-contract";

const minimal: MenuOrPricesProps = {
  title: "Precios",
  groups: [{ items: [{ name: "Corte de cabello" }] }],
};

describe("menu-or-prices", () => {
  it("cumple el contrato de sección", () => {
    assertSectionContract({
      definition: menuOrPrices,
      component: MenuOrPrices,
      minimalProps: minimal,
      source: sectionSource("menu-or-prices"),
    });
  });

  it("se ve entera con un solo renglón", () => {
    const wrapper = mount(MenuOrPrices, { props: minimal });
    expect(wrapper.findAll("li")).toHaveLength(1);
    expect(wrapper.get("li").text()).toContain("Corte de cabello");
  });

  it("sin precio no deja un hueco colgando", () => {
    const wrapper = mount(MenuOrPrices, { props: minimal });
    expect(wrapper.find(".price").exists()).toBe(false);
  });

  it("muestra el precio tal como lo escribió el cliente", () => {
    const wrapper = mount(MenuOrPrices, {
      props: { groups: [{ items: [{ name: "Corte", price: "$180" }] }], title: "Precios" },
    });
    expect(wrapper.get(".price").text()).toBe("$180");
  });

  it("omite el nombre del grupo cuando el cliente no lo dio", () => {
    expect(mount(MenuOrPrices, { props: minimal }).find("h3").exists()).toBe(false);
  });

  it("agrupa cuando el cliente dio grupos con nombre", () => {
    const wrapper = mount(MenuOrPrices, {
      props: {
        title: "Menú",
        groups: [
          { name: "Desayunos", items: [{ name: "Chilaquiles" }] },
          { name: "Comidas", items: [{ name: "Milanesa", description: "Con ensalada" }] },
        ],
      },
    });
    expect(wrapper.findAll("h3")).toHaveLength(2);
    expect(wrapper.findAll("li")).toHaveLength(2);
  });

  it("rechaza una sección sin ningún grupo", () => {
    expect(() => menuOrPrices.props.parse({ title: "Precios", groups: [] })).toThrow();
  });
});
