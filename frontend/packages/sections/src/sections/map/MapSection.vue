<script setup lang="ts">
import type { MapProps } from "./definition";

const props = defineProps<MapProps>();
</script>

<template>
  <!-- Sin mapas incrustados: nada de terceros, nada de JavaScript, nada de peso extra. -->
  <section class="map">
    <div class="inner">
      <h2 v-if="props.label">{{ props.label }}</h2>
      <p class="address">{{ props.address }}</p>
      <p v-if="props.hours" class="hours">{{ props.hours }}</p>
      <a v-if="props.mapsUrl" :href="props.mapsUrl" target="_blank" rel="noopener noreferrer">
        Ver en mapas
      </a>
    </div>
  </section>
</template>

<style scoped>
.map {
  padding: var(--space-xl) var(--space-lg);
  background: var(--color-surface);
  border-top: var(--border-subtle);
}
.inner {
  max-width: var(--page-max);
  margin: 0 auto;
}
@media (min-width: 768px) {
  .map { padding: var(--space-2xl) var(--space-lg); }
}
h2 {
  font: var(--font-heading);
  color: var(--color-ink);
  margin: 0 0 var(--space-md);
  overflow-wrap: anywhere;
}
.address {
  margin: 0;
  color: var(--color-ink);
  max-width: var(--measure);
  overflow-wrap: anywhere;
}
.hours {
  margin: var(--space-xs) 0 0;
  color: var(--color-ink-soft);
  font-size: var(--text-sm);
  max-width: var(--measure);
  overflow-wrap: anywhere;
}
a {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  margin-top: var(--space-md);
  color: var(--color-brand);
  font-weight: 600;
}
</style>
