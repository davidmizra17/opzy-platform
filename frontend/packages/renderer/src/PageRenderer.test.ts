import { mount, type VueWrapper } from "@vue/test-utils";
import { describe, expect, it, vi } from "vitest";
import { LIBRARY_VERSION, placeholder, type PageDocument } from "@opzy/sections";
import PageRenderer from "./PageRenderer.vue";

function document(locale: PageDocument["locale"], headline: string): PageDocument {
  return {
    library: LIBRARY_VERSION,
    locale,
    theme: { palette: "warm", font: "serif", radius: "md" },
    sections: [
      {
        id: "hero",
        type: "hero-split",
        props: {
          variant: "image-right",
          headline,
          cta: { label: "Pedir por WhatsApp", action: "whatsapp" },
        },
      },
    ],
  };
}

/** Las secciones se cargan bajo demanda: hay que esperar a que el import resuelva. */
async function waitForSection(wrapper: VueWrapper): Promise<void> {
  await vi.waitUntil(() => wrapper.find("h1").exists(), { timeout: 2000 });
}

describe("PageRenderer", () => {
  it("pasa el idioma del documento a las secciones", async () => {
    const wrapper = mount(PageRenderer, { props: { document: document("en", "") } });
    await waitForSection(wrapper);
    expect(wrapper.get("h1").text()).toBe(placeholder("headline", "en"));
  });

  it("usa español cuando el documento está en español", async () => {
    const wrapper = mount(PageRenderer, { props: { document: document("es", "") } });
    await waitForSection(wrapper);
    expect(wrapper.get("h1").text()).toBe(placeholder("headline", "es"));
  });

  it("aplica las variables del tema en la raíz de la página", () => {
    const wrapper = mount(PageRenderer, { props: { document: document("es", "Panadería Sol") } });
    const style = wrapper.get(".opzy-page").attributes("style") ?? "";
    expect(style).toContain("--color-brand");
    expect(style).toContain("--elevation-sm");
  });

  it("marca el idioma en el atributo lang", () => {
    const wrapper = mount(PageRenderer, { props: { document: document("en", "Sol Bakery") } });
    expect(wrapper.get(".opzy-page").attributes("lang")).toBe("en");
  });
});
