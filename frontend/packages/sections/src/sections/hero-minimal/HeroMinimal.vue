<script setup lang="ts">
import type { HeroMinimalProps } from "./definition";
import { usePlaceholder } from "../../locale";
import CtaLink from "../shared/CtaLink.vue";

const props = defineProps<HeroMinimalProps>();
const placeholder = usePlaceholder();
</script>

<template>
  <section class="hero">
    <h1>{{ props.headline || placeholder("headline") }}</h1>
    <CtaLink :cta="props.cta" />
  </section>
</template>

<style scoped>
.hero {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-lg);
  padding: var(--space-xl) var(--space-lg);
  max-width: var(--page-max);
  margin: 0 auto;
}
@media (min-width: 768px) {
  .hero { padding: var(--space-2xl) var(--space-lg); }
}
h1 {
  font: var(--font-display);
  color: var(--color-ink);
  margin: 0;
  max-width: var(--measure);
  overflow-wrap: anywhere;
}
</style>
