import { z } from "zod";

/** Acción del botón principal. Una sola forma para todas las secciones. */
export interface Cta {
  label: string;
  action: "whatsapp" | "call" | "form";
}

export const ctaSchema = z.object({
  label: z.string().max(30).describe("Texto del botón, en las palabras del cliente."),
  action: z
    .enum(["whatsapp", "call", "form"])
    .describe("Qué pasa al tocarlo: escribir por WhatsApp, llamar o abrir el formulario."),
}) satisfies z.ZodType<Cta, z.ZodTypeDef, unknown>;
