import { z } from "zod";
import { defineSection } from "../../types";

export interface AboutProps {
  title: string;
  body: string;
  imageId?: string;
  highlights?: string[];
}

export const about = defineSection({
  type: "about",
  description:
    "Quién es el negocio, en las palabras del cliente. No inventar historia, años ni logros.",
  props: z.object({
    title: z.string().max(60),
    body: z.string().max(600).describe("Lo que contó el cliente sobre su negocio, sin adornos."),
    imageId: z.string().optional().describe("ID de un asset subido por el cliente."),
    highlights: z
      .array(z.string().max(40))
      .max(4)
      .optional()
      .describe("Tres o cuatro datos cortos que dio el cliente. Omitir si no dio ninguno."),
  }) satisfies z.ZodType<AboutProps, z.ZodTypeDef, unknown>,
});
