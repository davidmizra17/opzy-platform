import { z } from "zod";
import { defineSection } from "../../types";
import { ctaSchema, type Cta } from "../shared/cta";

export interface HeroFullImageProps {
  overlay: "none" | "soft" | "strong";
  headline: string;
  subheadline?: string;
  imageId?: string;
  cta: Cta;
}

export const heroFullImage = defineSection({
  type: "hero-full-image",
  description:
    "Foto a sangre con el titular encima. Usar solo si el cliente dio una foto buena y amplia.",
  props: z.object({
    overlay: z
      .enum(["none", "soft", "strong"])
      .default("soft")
      .describe("Velo sobre la foto. Más fuerte cuando la foto tiene mucho detrás del texto."),
    headline: z.string().max(80).describe("Titular principal. Solo con datos del cliente."),
    subheadline: z.string().max(160).optional(),
    imageId: z.string().optional().describe("ID de un asset subido por el cliente."),
    cta: ctaSchema,
  }) satisfies z.ZodType<HeroFullImageProps, z.ZodTypeDef, unknown>,
});
