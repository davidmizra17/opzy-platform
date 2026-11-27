import { about } from "./sections/about/definition";
import { contact } from "./sections/contact/definition";
import { faq } from "./sections/faq/definition";
import { footer } from "./sections/footer/definition";
import { gallery } from "./sections/gallery/definition";
import { map } from "./sections/map/definition";
import { menuOrPrices } from "./sections/menu-or-prices/definition";
import { testimonials } from "./sections/testimonials/definition";
import { heroCentered } from "./sections/hero-centered/definition";
import { heroFullImage } from "./sections/hero-full-image/definition";
import { heroMinimal } from "./sections/hero-minimal/definition";
import { heroSplit } from "./sections/hero-split/definition";
import { servicesGrid } from "./sections/services-grid/definition";

/** Todas las secciones disponibles. Agregar una nueva aquí y en registry.ts. */
export const sectionDefinitions = [
  heroSplit,
  heroCentered,
  heroFullImage,
  heroMinimal,
  servicesGrid,
  about,
  menuOrPrices,
  gallery,
  testimonials,
  faq,
  contact,
  map,
  footer,
] as const;

export type SectionType = (typeof sectionDefinitions)[number]["type"];

/** Versión de la librería. Subirla al cambiar secciones; los cambios deben ser compatibles. */
export const LIBRARY_VERSION = "0.6.0";
