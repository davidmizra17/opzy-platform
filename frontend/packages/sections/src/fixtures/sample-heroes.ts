import { LIBRARY_VERSION } from "../definitions";
import type { SampleFixture } from "./types";

/** Páginas cortas para los heroes que no entran en la muestra grande. */

export const sampleHeroCentered: SampleFixture = {
  name: "sample-hero-centered",
  clientFacts: [],
  document: {
    library: LIBRARY_VERSION,
    locale: "es",
    theme: { palette: "default", font: "default", radius: "sm" },
    sections: [
      {
        id: "hero",
        type: "hero-centered",
        props: {
          align: "center",
          headline: "Plomería Rivas: fugas y destapes el mismo día",
          subheadline: "Presupuesto antes de empezar.",
          cta: { label: "Llamar ahora", action: "call" },
        },
      },
      { id: "cierre", type: "footer", props: { businessName: "Plomería Rivas" } },
    ],
  },
};

export const sampleHeroFullImage: SampleFixture = {
  name: "sample-hero-full-image",
  clientFacts: [],
  document: {
    library: LIBRARY_VERSION,
    locale: "es",
    theme: { palette: "barrio", font: "serif", radius: "md" },
    sections: [
      {
        id: "hero",
        type: "hero-full-image",
        props: {
          overlay: "soft",
          headline: "Salón Aurora",
          subheadline: "Corte, color y peinado.",
          imageId: "foto-salon",
          cta: { label: "Agendar cita", action: "whatsapp" },
        },
      },
      { id: "cierre", type: "footer", props: { businessName: "Salón Aurora" } },
    ],
  },
};

export const sampleHeroMinimal: SampleFixture = {
  name: "sample-hero-minimal",
  clientFacts: [],
  document: {
    library: LIBRARY_VERSION,
    locale: "es",
    theme: { palette: "night", font: "default", radius: "none" },
    sections: [
      {
        id: "hero",
        type: "hero-minimal",
        props: {
          headline: "Clases de guitarra a domicilio",
          cta: { label: "Escríbeme", action: "whatsapp" },
        },
      },
      { id: "cierre", type: "footer", props: { businessName: "Clases con Beto" } },
    ],
  },
};
