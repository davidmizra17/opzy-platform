<script setup lang="ts">
import type { AboutProps } from "./definition";

const props = defineProps<AboutProps>();
</script>

<template>
  <section class="about" :class="{ 'no-image': !props.imageId }">
    <div class="copy">
      <h2>{{ props.title }}</h2>
      <p>{{ props.body }}</p>
      <ul v-if="props.highlights?.length">
        <li v-for="item in props.highlights" :key="item">{{ item }}</li>
      </ul>
    </div>
    <div v-if="props.imageId" class="media" :data-image="props.imageId" aria-hidden="true" />
  </section>
</template>

<style scoped>
.about {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-lg);
  padding: var(--space-xl) var(--space-lg);
  max-width: var(--page-max);
  margin: 0 auto;
  align-items: center;
}
@media (min-width: 768px) {
  .about { padding: var(--space-2xl) var(--space-lg); }
  /* Sin foto no hay segunda columna: el texto queda en su ancho de lectura. */
  .about:not(.no-image) { grid-template-columns: 1fr 1fr; }
}
.copy { min-width: 0; }
h2 {
  font: var(--font-heading);
  color: var(--color-ink);
  margin: 0 0 var(--space-md);
  overflow-wrap: anywhere;
}
p {
  color: var(--color-ink-soft);
  margin: 0;
  max-width: var(--measure);
  overflow-wrap: anywhere;
}
ul {
  list-style: none;
  margin: var(--space-md) 0 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-sm);
}
li {
  padding: var(--space-xs) var(--space-sm);
  border: var(--border-subtle);
  border-radius: var(--radius-inner);
  background: var(--color-surface-muted);
  color: var(--color-ink);
  font-size: var(--text-sm);
}
.media {
  aspect-ratio: 4 / 3;
  border-radius: var(--radius);
  background: var(--color-surface-muted);
  box-shadow: var(--elevation-sm);
}
</style>
