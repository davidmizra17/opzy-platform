import { z } from "zod";
import { defineSection } from "../../types";

export interface TestimonialsProps {
  title?: string;
  items: { quote: string; author: string; role?: string }[];
}

export const testimonials = defineSection({
  type: "testimonials",
  description:
    "Solo testimonios que el cliente proporcionó, con el nombre de quien los dijo. Nunca escribir uno.",
  props: z.object({
    title: z.string().max(60).optional(),
    items: z
      .array(
        z.object({
          quote: z.string().max(280).describe("Palabras textuales de quien lo dijo."),
          author: z.string().max(60).describe("Quién lo dijo. Sin nombre no se publica."),
          role: z.string().max(60).optional(),
        }),
      )
      .min(1)
      .max(6)
      .describe("Si el cliente no dio testimonios, no usar esta sección."),
  }) satisfies z.ZodType<TestimonialsProps, z.ZodTypeDef, unknown>,
});
