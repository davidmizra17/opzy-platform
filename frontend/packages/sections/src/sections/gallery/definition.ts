import { z } from "zod";
import { defineSection } from "../../types";

export interface GalleryProps {
  title?: string;
  layout: "grid" | "strip";
  imageIds: string[];
}

export const gallery = defineSection({
  type: "gallery",
  description: "Fotos del trabajo o del local. Solo usar si el cliente subió fotos.",
  props: z.object({
    title: z.string().max(60).optional(),
    layout: z
      .enum(["grid", "strip"])
      .default("grid")
      .describe("grid para varias fotos parejas, strip para una fila que se desliza."),
    imageIds: z
      .array(z.string())
      .min(1)
      .max(12)
      .describe("IDs de assets que subió el cliente. Sin fotos no se usa esta sección."),
  }) satisfies z.ZodType<GalleryProps, z.ZodTypeDef, unknown>,
});
