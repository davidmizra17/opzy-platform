<script setup lang="ts">
import type { HeroCenteredProps } from "./definition";
import { usePlaceholder } from "../../locale";
import CtaLink from "../shared/CtaLink.vue";

const props = defineProps<HeroCenteredProps>();
const placeholder = usePlaceholder();
</script>

<template>
  <section class="hero" :class="props.align">
    <h1>{{ props.headline || placeholder("headline") }}</h1>
    <p v-if="props.subheadline">{{ props.subheadline }}</p>
    <CtaLink :cta="props.cta" />
  </section>
</template>

<style scoped>
.hero {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
  padding: var(--space-xl) var(--space-lg);
  max-width: var(--page-max);
  margin: 0 auto;
}
.hero.center {
  align-items: center;
  text-align: center;
}
.hero.left {
  align-items: flex-start;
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
p {
  color: var(--color-ink-soft);
  margin: 0;
  max-width: var(--measure);
  overflow-wrap: anywhere;
}
</style>
