import { LIBRARY_VERSION } from "../definitions";
import type { SampleFixture } from "./types";

/** Panadería con el catálogo completo: un hero y las nueve secciones que no son hero. */
export const samplePage: SampleFixture = {
  name: "sample-page",
  clientFacts: [
    "Mi WhatsApp es el +52 55 1234 5678",
    "El teléfono del local es 55 8765 4321",
    "El pan de masa madre cuesta $65",
    "Las tortas por encargo salen en $320",
  ],
  document: {
    library: LIBRARY_VERSION,
    locale: "es",
    theme: { palette: "warm", font: "serif", radius: "lg" },
    sections: [
      {
        id: "hero",
        type: "hero-split",
        props: {
          variant: "image-right",
          headline: "Pan de masa madre, horneado cada mañana",
          subheadline: "Panadería familiar en la colonia Obrera.",
          cta: { label: "Pedir por WhatsApp", action: "whatsapp" },
        },
      },
      {
        id: "servicios",
        type: "services-grid",
        props: {
          title: "Lo que hacemos",
          columns: 3,
          items: [
            { name: "Panadería", description: "Masa madre y pan del día." },
            { name: "Pasteles", description: "Por encargo, con aviso." },
            { name: "Café", description: "Para llevar." },
          ],
        },
      },
      {
        id: "nosotros",
        type: "about",
        props: {
          title: "Quiénes somos",
          body: "Somos una panadería familiar. Amasamos en la mañana y vendemos lo del día; cuando se acaba, se acaba.",
          highlights: ["Negocio familiar", "Masa madre propia"],
        },
      },
      {
        id: "precios",
        type: "menu-or-prices",
        props: {
          title: "Precios",
          groups: [
            {
              name: "Panadería",
              items: [
                { name: "Pan de masa madre", price: "$65" },
                { name: "Bolillo", description: "Recién salido." },
              ],
            },
            {
              name: "Por encargo",
              items: [{ name: "Torta de cumpleaños", description: "Con dos días de aviso.", price: "$320" }],
            },
          ],
        },
      },
      {
        id: "galeria",
        type: "gallery",
        props: { title: "El local", layout: "grid", imageIds: ["foto-local", "foto-mostrador"] },
      },
      {
        id: "testimonios",
        type: "testimonials",
        props: {
          title: "Lo que dicen los vecinos",
          items: [
            { quote: "El pan sabe como el de antes.", author: "Doña Carmen", role: "Vecina" },
            { quote: "Siempre llegan con el pedido a tiempo.", author: "Luis" },
          ],
        },
      },
      {
        id: "preguntas",
        type: "faq",
        props: {
          title: "Preguntas frecuentes",
          items: [
            { question: "¿Hacen entregas?", answer: "Sí, en la colonia y en las de al lado." },
            { question: "¿Aceptan encargos?", answer: "Sí, con dos días de aviso." },
          ],
        },
      },
      {
        id: "ubicacion",
        type: "map",
        props: {
          label: "Dónde estamos",
          address: "Calle Allende s/n, Col. Obrera",
          hours: "Abrimos de martes a domingo, temprano",
          mapsUrl: "https://maps.example.com/panaderia-sol",
        },
      },
      {
        id: "contacto",
        type: "contact",
        props: {
          title: "Contáctanos",
          whatsapp: "+52 55 1234 5678",
          phone: "55 8765 4321",
          address: "Calle Allende s/n, Col. Obrera",
        },
      },
      {
        id: "cierre",
        type: "footer",
        props: {
          businessName: "Panadería Sol",
          links: [{ label: "Precios", href: "#precios" }],
          contact: { whatsapp: "+52 55 1234 5678" },
          note: "Cerramos los lunes",
        },
      },
    ],
  },
};
