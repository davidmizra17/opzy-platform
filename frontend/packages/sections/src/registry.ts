import { defineAsyncComponent, type Component } from "vue";
import type { SectionType } from "./definitions";

/**
 * Tipo de sección -> componente Vue, cargado bajo demanda.
 * Una página con 4 secciones descarga solo esos 4 componentes.
 */
const loaders: Record<SectionType, () => Promise<{ default: Component }>> = {
  "hero-split": () => import("./sections/hero-split/HeroSplit.vue"),
  "hero-centered": () => import("./sections/hero-centered/HeroCentered.vue"),
  "hero-full-image": () => import("./sections/hero-full-image/HeroFullImage.vue"),
  "hero-minimal": () => import("./sections/hero-minimal/HeroMinimal.vue"),
  "services-grid": () => import("./sections/services-grid/ServicesGrid.vue"),
  about: () => import("./sections/about/About.vue"),
  "menu-or-prices": () => import("./sections/menu-or-prices/MenuOrPrices.vue"),
  gallery: () => import("./sections/gallery/Gallery.vue"),
  testimonials: () => import("./sections/testimonials/Testimonials.vue"),
  faq: () => import("./sections/faq/Faq.vue"),
  contact: () => import("./sections/contact/Contact.vue"),
  map: () => import("./sections/map/MapSection.vue"),
  footer: () => import("./sections/footer/Footer.vue"),
};

const cache = new Map<string, Component>();

export function sectionComponent(type: string): Component | undefined {
  if (!(type in loaders)) return undefined;
  if (!cache.has(type)) {
    cache.set(type, defineAsyncComponent(loaders[type as SectionType]));
  }
  return cache.get(type);
}
