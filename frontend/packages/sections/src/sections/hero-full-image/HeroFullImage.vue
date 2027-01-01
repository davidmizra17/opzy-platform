<script setup lang="ts">
import { computed } from "vue";
import type { HeroFullImageProps } from "./definition";
import { usePlaceholder } from "../../locale";
import CtaLink from "../shared/CtaLink.vue";

const props = defineProps<HeroFullImageProps>();
const placeholder = usePlaceholder();

/** Sin foto la sección no se rompe: queda un bloque con el color de marca. */
const classes = computed(() => [
  `overlay-${props.overlay}`,
  props.imageId ? "has-image" : "no-image",
]);
</script>

<template>
  <section class="hero" :class="classes" :data-image="props.imageId">
    <div class="copy">
      <h1>{{ props.headline || placeholder("headline") }}</h1>
      <p v-if="props.subheadline">{{ props.subheadline }}</p>
      <CtaLink :cta="props.cta" />
    </div>
  </section>
</template>

<style scoped>
.hero {
  display: flex;
  align-items: flex-end;
  min-height: 60vh;
  padding: var(--space-xl) var(--space-lg);
  background-color: var(--color-surface-muted);
  background-size: cover;
  background-position: center;
}
.hero.no-image {
  background-color: var(--color-brand);
  min-height: 44vh;
}
.hero.no-image h1,
.hero.no-image p {
  color: var(--color-on-brand);
}
.hero.has-image.overlay-soft .copy,
.hero.has-image.overlay-strong .copy {
  border-radius: var(--radius);
  padding: var(--space-md);
}
.hero.has-image.overlay-soft .copy { background: var(--scrim-soft); }
.hero.has-image.overlay-strong .copy { background: var(--scrim-strong); }
.copy {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
  align-items: flex-start;
  width: 100%;
  max-width: var(--page-max);
  margin: 0 auto;
  min-width: 0;
}
h1 {
  font: var(--font-display);
  color: var(--color-surface);
  margin: 0;
  max-width: var(--measure);
  overflow-wrap: anywhere;
}
p {
  color: var(--color-surface);
  margin: 0;
  max-width: var(--measure);
  overflow-wrap: anywhere;
}
</style>
