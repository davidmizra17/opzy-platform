import { z } from "zod";
import { defineSection } from "../../types";

export interface FaqProps {
  title?: string;
  items: { question: string; answer: string }[];
}

export const faq = defineSection({
  type: "faq",
  description: "Preguntas frecuentes con las respuestas que dio el cliente.",
  props: z.object({
    title: z.string().max(60).optional(),
    items: z
      .array(
        z.object({
          question: z.string().max(120),
          answer: z.string().max(400).describe("La respuesta del cliente, sin inventar detalles."),
        }),
      )
      .min(1)
      .max(8),
  }) satisfies z.ZodType<FaqProps, z.ZodTypeDef, unknown>,
});
