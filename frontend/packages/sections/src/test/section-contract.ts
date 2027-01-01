import { mount } from "@vue/test-utils";
import { readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { expect } from "vitest";
import type { Component } from "vue";
import type { SectionDefinition } from "../types";

export interface SectionContract {
  definition: SectionDefinition;
  component: Component;
  /** Los props mínimos con los que el agente puede crear la sección. */
  minimalProps: unknown;
  /** Contenido del archivo .vue, para revisar su CSS: el CSS no llega al DOM. */
  source: string;
}

/** Lee el .vue de una sección a partir de su tipo. */
export function sectionSource(type: string): string {
  const dir = resolve(process.cwd(), "src/sections", type);
  const file = readdirSync(dir).find((name) => name.endsWith(".vue"));
  if (!file) throw new Error(`La sección ${type} no tiene componente .vue`);
  return readFileSync(resolve(dir, file), "utf8");
}

function digitsIn(value: unknown): Set<string> {
  const found = new Set<string>();
  const walk = (node: unknown): void => {
    if (typeof node === "string") {
      for (const match of node.matchAll(/\d+/g)) found.add(match[0]);
    } else if (Array.isArray(node)) {
      node.forEach(walk);
    } else if (node && typeof node === "object") {
      Object.values(node).forEach(walk);
    }
  };
  walk(value);
  return found;
}

function styleBlock(source: string): string {
  return source.match(/<style[^>]*>([\s\S]*?)<\/style>/)?.[1] ?? "";
}

/**
 * El contrato que toda sección cumple. Falla ruidosamente en lugar de dejar
 * pasar una sección que inventa datos o que escribe colores a mano.
 */
export function assertSectionContract({
  definition,
  component,
  minimalProps,
  source,
}: SectionContract): void {
  // 1. Los props mínimos alcanzan de verdad.
  const parsed = definition.props.parse(minimalProps);

  // 2. La descripción le dice al agente cuándo usarla.
  expect(
    definition.description.length,
    `la sección ${definition.type} necesita una descripción que diga cuándo usarla`,
  ).toBeGreaterThan(20);

  // 3. Monta con lo mínimo: sin opcionales no debe romperse.
  const wrapper = mount(component, { props: parsed as Record<string, unknown> });
  const text = wrapper.text();

  // 4. Regla de hechos: ningún número que el cliente no haya dado.
  const given = digitsIn(parsed);
  for (const match of text.matchAll(/\d+/g)) {
    expect(
      given.has(match[0]),
      `la sección ${definition.type} muestra el número ${match[0]}, que no está en sus props`,
    ).toBe(true);
  }

  // 5. Sin JavaScript en lo publicado.
  expect(wrapper.html(), `la sección ${definition.type} no debe traer JavaScript`).not.toMatch(
    /onclick=/i,
  );

  // 6. Solo variables del tema: ni colores ni tamaños de letra escritos a mano.
  const style = styleBlock(source);
  const color = style.match(/#[0-9a-f]{3,8}\b/i);
  expect(color?.[0], `la sección ${definition.type} escribe el color ${color?.[0]} en lugar de usar el tema`).toBeUndefined();

  const rgb = style.match(/\brgba?\(/i);
  expect(rgb?.[0], `la sección ${definition.type} escribe un color rgb() en lugar de usar el tema`).toBeUndefined();

  // El valor se captura y se revisa aparte: un lookahead aquí retrocede sobre el espacio.
  const hardcodedSize = [...style.matchAll(/font-size:\s*([^;}]+)/gi)]
    .map((match) => (match[1] ?? "").trim())
    .find((value) => !value.startsWith("var("));
  expect(
    hardcodedSize,
    `la sección ${definition.type} fija font-size: "${hardcodedSize}" en lugar de usar la escala del tema`,
  ).toBeUndefined();
}
