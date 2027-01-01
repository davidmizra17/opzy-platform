import { z } from "zod";
import { defineSection } from "../../types";

export interface MapProps {
  address: string;
  label?: string;
  hours?: string;
  mapsUrl?: string;
}

export const map = defineSection({
  type: "map",
  description:
    "Dónde está el negocio y cómo llegar. Dirección y horario tal como los dio el cliente.",
  props: z.object({
    address: z.string().max(200).describe("Dirección tal como la dio el cliente."),
    label: z.string().max(60).optional().describe("Título de la sección, si hace falta."),
    hours: z.string().max(200).optional().describe("Horario tal como lo dio el cliente."),
    mapsUrl: z
      .string()
      .url()
      .max(500)
      .optional()
      .describe("Enlace para abrir la dirección en la app de mapas. Omitir si no se tiene."),
  }) satisfies z.ZodType<MapProps, z.ZodTypeDef, unknown>,
});
