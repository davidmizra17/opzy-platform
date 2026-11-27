<script setup lang="ts">
import type { HeroSplitProps } from "./definition";
import { usePlaceholder } from "../../locale";

const props = defineProps<HeroSplitProps>();
const placeholder = usePlaceholder();
</script>

<template>
  <section class="hero" :class="props.variant">
    <div class="copy">
      <h1>{{ props.headline || placeholder("headline") }}</h1>
      <p v-if="props.subheadline">{{ props.subheadline }}</p>
      <a class="cta" :data-action="props.cta.action">{{ props.cta.label }}</a>
    </div>
    <div class="media" :data-image="props.imageId ?? ''" aria-hidden="true" />
  </section>
</template>

<style scoped>
.hero {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-lg);
  padding: var(--space-xl) var(--space-lg);
  align-items: center;
  max-width: var(--page-max);
  margin: 0 auto;
}
@media (min-width: 768px) {
  .hero { grid-template-columns: 1fr 1fr; padding: var(--space-2xl) var(--space-lg); }
  .hero.image-left .media { order: -1; }
}
/* min-width: 0 evita que un titular largo estire la columna del grid. */
.copy { min-width: 0; }
h1 {
  font: var(--font-display);
  color: var(--color-ink);
  margin: 0 0 var(--space-sm);
  overflow-wrap: anywhere;
}
p {
  color: var(--color-ink-soft);
  margin: 0 0 var(--space-md);
  max-width: var(--measure);
  overflow-wrap: anywhere;
}
.cta {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: var(--space-sm) var(--space-md);
  border-radius: var(--radius);
  background: var(--color-brand);
  color: var(--color-on-brand);
  font-weight: 600;
  text-decoration: none;
}
.media {
  aspect-ratio: 4 / 3;
  border-radius: var(--radius);
  background: var(--color-surface-muted);
  box-shadow: var(--elevation-sm);
}
</style>
