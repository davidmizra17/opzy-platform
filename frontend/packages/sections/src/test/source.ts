import { readFileSync } from "node:fs";
import { resolve } from "node:path";

/** Lee el archivo fuente de un componente. Para afirmar sobre su CSS, que no llega al DOM. */
export function sourceOf(relativePath: string): string {
  return readFileSync(resolve(process.cwd(), relativePath), "utf8");
}
