import { z } from "zod";
import { defineSection } from "../../types";

export interface FooterProps {
  businessName: string;
  links?: { label: string; href: string }[];
  contact?: { whatsapp?: string; phone?: string; email?: string };
  note?: string;
}

export const footer = defineSection({
  type: "footer",
  description: "Cierre de la página con el nombre del negocio y cómo contactarlo.",
  props: z.object({
    businessName: z.string().max(60).describe("Nombre del negocio, como lo dio el cliente."),
    links: z
      .array(z.object({ label: z.string().max(30), href: z.string().max(200) }))
      .max(5)
      .optional()
      .describe("Enlaces a secciones de la misma página, como #servicios."),
    contact: z
      .object({
        whatsapp: z.string().max(32).optional(),
        phone: z.string().max(32).optional(),
        email: z.string().max(120).optional(),
      })
      .optional(),
    note: z.string().max(140).optional().describe("Aviso corto que dio el cliente."),
  }) satisfies z.ZodType<FooterProps, z.ZodTypeDef, unknown>,
});
