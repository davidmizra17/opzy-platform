import { z } from "zod";
import { defineSection } from "../../types";

export interface MenuOrPricesProps {
  title: string;
  groups: {
    name?: string;
    items: { name: string; description?: string; price?: string }[];
  }[];
}

export const menuOrPrices = defineSection({
  type: "menu-or-prices",
  description:
    "Lista de productos o servicios con precio opcional. Los precios son texto y solo se escriben si el cliente los dio.",
  props: z.object({
    title: z.string().max(60),
    groups: z
      .array(
        z.object({
          name: z.string().max(40).optional().describe("Nombre del grupo, si el cliente agrupó."),
          items: z
            .array(
              z.object({
                name: z.string().max(60),
                description: z.string().max(140).optional(),
                price: z
                  .string()
                  .max(20)
                  .optional()
                  .describe("Precio tal como lo dijo el cliente. Omitir si no lo dio."),
              }),
            )
            .min(1)
            .max(30),
        }),
      )
      .min(1)
      .max(6),
  }) satisfies z.ZodType<MenuOrPricesProps, z.ZodTypeDef, unknown>,
});
