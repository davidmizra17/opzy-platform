import {
  computed,
  inject,
  provide,
  toValue,
  type ComputedRef,
  type InjectionKey,
  type MaybeRefOrGetter,
} from "vue";

export type Locale = "es" | "en";

/** Copias para campos que el cliente no llenó. Nunca llevan dígitos: los rechaza la regla de hechos. */
export const PLACEHOLDER_KEYS = ["headline"] as const;

export type PlaceholderKey = (typeof PLACEHOLDER_KEYS)[number];

const COPY: Record<Locale, Record<PlaceholderKey, string>> = {
  es: { headline: "Tu titular aquí" },
  en: { headline: "Your headline here" },
};

/** Copia de placeholder en el idioma pedido. */
export function placeholder(key: PlaceholderKey, locale: Locale = "es"): string {
  return COPY[locale][key];
}

const localeKey = Symbol("opzy-locale") as InjectionKey<ComputedRef<Locale>>;

/** La provee el renderer con el idioma del documento. */
export function provideLocale(locale: MaybeRefOrGetter<Locale>): void {
  provide(
    localeKey,
    computed(() => toValue(locale)),
  );
}

/** Idioma del documento. Español por defecto, para que una sección funcione sola. */
export function useLocale(): ComputedRef<Locale> {
  return inject(
    localeKey,
    computed<Locale>(() => "es"),
  );
}

/** Devuelve placeholders ya resueltos en el idioma del documento. */
export function usePlaceholder(): (key: PlaceholderKey) => string {
  const locale = useLocale();
  return (key) => placeholder(key, locale.value);
}
