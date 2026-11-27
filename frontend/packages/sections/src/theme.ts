import { z } from "zod";

/**
 * Primitivos del tema. Las secciones solo consumen las variables CSS que
 * devuelve `themeVars`: nunca leen estos objetos en tiempo de ejecución.
 *
 * Cada paleta trae una `description` que viaja al catálogo del agente, para que
 * elija según el giro del negocio y no al azar.
 */
export const palettes = {
  default: {
    description:
      "Taller: blanco, tinta oscura y líneas finas. Para oficios, servicios técnicos y clínicas que necesitan verse directos y confiables.",
    brand: "#0F766E",
    onBrand: "#FFFFFF",
    accent: "#0F766E",
    onAccent: "#FFFFFF",
    ink: "#111827",
    inkSoft: "#4B5563",
    surface: "#FFFFFF",
    surfaceMuted: "#F3F4F6",
    border: "#E5E7EB",
    elevationSm: "none",
    elevationMd: "none",
  },
  warm: {
    description:
      "Mercado: crema, terracota y esquinas generosas. Para panaderías, cafés y comercio artesanal que quieren sentirse hechos a mano.",
    brand: "#B45309",
    onBrand: "#FFFFFF",
    accent: "#B45309",
    onAccent: "#FFFFFF",
    ink: "#1C1917",
    inkSoft: "#57534E",
    surface: "#FFFBF5",
    surfaceMuted: "#F5EDE3",
    border: "transparent",
    elevationSm: "none",
    elevationMd: "none",
  },
  barrio: {
    description:
      "Barrio: verde profundo con acento mostaza y tarjetas elevadas. Para negocios familiares de cara al consumidor, como clínicas, estéticas y tiendas de barrio.",
    brand: "#14312B",
    onBrand: "#FDFCF7",
    accent: "#FBD24E",
    onAccent: "#14312B",
    ink: "#14312B",
    inkSoft: "#4A635C",
    surface: "#FDFCF7",
    surfaceMuted: "#FFFFFF",
    border: "transparent",
    elevationSm: "0 1px 2px rgba(20, 49, 43, 0.08)",
    elevationMd: "0 1px 2px rgba(20, 49, 43, 0.08), 0 6px 16px -8px rgba(20, 49, 43, 0.18)",
  },
  night: {
    description:
      "Noche: fondo oscuro con acento celeste. Para negocios nocturnos como bares, salones de eventos y estudios de tatuaje.",
    brand: "#38BDF8",
    onBrand: "#0B1220",
    accent: "#38BDF8",
    onAccent: "#0B1220",
    ink: "#F1F5F9",
    inkSoft: "#94A3B8",
    surface: "#0B1220",
    surfaceMuted: "#16213A",
    border: "#1F2C4A",
    elevationSm: "0 1px 2px rgba(0, 0, 0, 0.4)",
    elevationMd: "0 8px 24px -10px rgba(0, 0, 0, 0.6)",
  },
} as const;

export const fonts = {
  default: {
    description:
      "Inter en todo: neutra y muy legible en pantallas chicas. Es la opción segura para servicios y oficios.",
    display: "700 2.5rem/1.1 'Inter', system-ui, sans-serif",
    heading: "600 1.75rem/1.2 'Inter', system-ui, sans-serif",
    body: "400 1rem/1.6 'Inter', system-ui, sans-serif",
  },
  serif: {
    description:
      "Fraunces en los títulos e Inter en el cuerpo: más cálida y artesanal. Va bien con comida, cuidado personal y oficios tradicionales.",
    display: "700 2.75rem/1.1 'Fraunces', Georgia, serif",
    heading: "600 1.875rem/1.2 'Fraunces', Georgia, serif",
    body: "400 1rem/1.6 'Inter', system-ui, sans-serif",
  },
} as const;

/** Velo sobre una foto, con la tinta de la paleta: las secciones no escriben colores. */
function scrim(hex: string, alpha: number): string {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
}

/** Junta las descripciones en una guía para el agente, dentro del JSON Schema. */
function guidance(entries: Record<string, { description: string }>): string {
  return Object.entries(entries)
    .map(([key, value]) => `${key} — ${value.description}`)
    .join(" / ");
}

const radii = { none: "0", sm: "6px", md: "12px", lg: "24px" } as const;

/** Esquina de las tarjetas que viven dentro de una sección: un paso más cerrada. */
const innerRadii = { none: "0", sm: "4px", md: "8px", lg: "14px" } as const;

export const themeSchema = z.object({
  palette: z
    .enum(Object.keys(palettes) as [keyof typeof palettes, ...(keyof typeof palettes)[]])
    .describe(`Paleta de la página. Elegir según el giro del negocio. ${guidance(palettes)}`),
  font: z
    .enum(Object.keys(fonts) as [keyof typeof fonts, ...(keyof typeof fonts)[]])
    .describe(`Tipografía de la página. ${guidance(fonts)}`),
  radius: z.enum(["none", "sm", "md", "lg"]),
});

export type Theme = z.infer<typeof themeSchema>;

/** Convierte el tema del documento en variables CSS que usan todas las secciones. */
export function themeVars(theme: Theme): Record<string, string> {
  const p = palettes[theme.palette];
  const f = fonts[theme.font];
  return {
    "--color-brand": p.brand,
    "--color-on-brand": p.onBrand,
    "--color-accent": p.accent,
    "--color-on-accent": p.onAccent,
    "--color-ink": p.ink,
    "--color-ink-soft": p.inkSoft,
    "--color-surface": p.surface,
    "--color-surface-muted": p.surfaceMuted,
    "--border-subtle": `1px solid ${p.border}`,
    "--elevation-sm": p.elevationSm,
    "--elevation-md": p.elevationMd,
    "--scrim-soft": scrim(p.ink, 0.45),
    "--scrim-strong": scrim(p.ink, 0.68),
    "--font-display": f.display,
    "--font-heading": f.heading,
    "--font-body": f.body,
    "--text-sm": "0.875rem",
    "--text-base": "1rem",
    "--text-lg": "1.125rem",
    "--radius": radii[theme.radius],
    "--radius-inner": innerRadii[theme.radius],
    "--space-xs": "0.25rem",
    "--space-sm": "0.5rem",
    "--space-md": "1rem",
    "--space-lg": "1.5rem",
    "--space-xl": "3rem",
    "--space-2xl": "4.5rem",
    "--measure": "65ch",
    "--page-max": "1120px",
  };
}
