import { z } from "zod";
import { defineSection } from "../../types";
import { ctaSchema, type Cta } from "../shared/cta";

export interface HeroMinimalProps {
  headline: string;
  cta: Cta;
}

export const heroMinimal = defineSection({
  type: "hero-minimal",
  description:
    "Una línea y un botón. Para negocios de un solo servicio que quieren algo muy directo.",
  props: z.object({
    headline: z.string().max(80).describe("Titular principal. Solo con datos del cliente."),
    cta: ctaSchema,
  }) satisfies z.ZodType<HeroMinimalProps, z.ZodTypeDef, unknown>,
});
