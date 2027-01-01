import { z } from "zod";
import { defineSection } from "../../types";
import { ctaSchema, type Cta } from "../shared/cta";

/** Props del componente. El compilador de Vue necesita una interfaz explícita. */
export interface HeroCenteredProps {
  align: "center" | "left";
  headline: string;
  subheadline?: string;
  cta: Cta;
}

export const heroCentered = defineSection({
  type: "hero-centered",
  description:
    "Titular centrado, sin foto. Es la mejor opción cuando el cliente no tiene fotos. Va primero en la página.",
  props: z.object({
    align: z.enum(["center", "left"]).default("center"),
    headline: z.string().max(80).describe("Titular principal. Solo con datos del cliente."),
    subheadline: z.string().max(160).optional(),
    cta: ctaSchema,
  }) satisfies z.ZodType<HeroCenteredProps, z.ZodTypeDef, unknown>,
});
