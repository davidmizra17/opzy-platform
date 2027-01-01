import { samplePage } from "./sample-page";
import { sampleHeroCentered, sampleHeroFullImage, sampleHeroMinimal } from "./sample-heroes";

export { samplePage, sampleHeroCentered, sampleHeroFullImage, sampleHeroMinimal };
export type { SampleFixture } from "./types";

/** Todas las muestras. Entre las cuatro usan los trece tipos de sección. */
export const sampleFixtures = [
  samplePage,
  sampleHeroCentered,
  sampleHeroFullImage,
  sampleHeroMinimal,
] as const;
