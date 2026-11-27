import type { PageDocument } from "../document";

/**
 * Página de muestra junto a los hechos que dio el cliente.
 *
 * Los hechos viajan con el documento porque la regla de hechos del backend
 * rechaza cualquier número que el cliente no haya dicho: sin ellos no se puede
 * comprobar que la muestra sea honesta.
 */
export interface SampleFixture {
  name: string;
  document: PageDocument;
  clientFacts: string[];
}
