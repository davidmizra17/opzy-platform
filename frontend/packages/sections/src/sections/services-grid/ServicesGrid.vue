<script setup lang="ts">
import type { ServicesGridProps } from "./definition";

const props = defineProps<ServicesGridProps>();
</script>

<template>
  <section class="services">
    <h2>{{ props.title }}</h2>
    <ul :style="{ '--cols': props.columns }">
      <li v-for="item in props.items" :key="item.name">
        <h3>{{ item.name }}</h3>
        <p v-if="item.description">{{ item.description }}</p>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.services {
  padding: var(--space-xl) var(--space-lg);
  max-width: var(--page-max);
  margin: 0 auto;
}
h2 {
  font: var(--font-heading);
  color: var(--color-ink);
  margin: 0 0 var(--space-lg);
  overflow-wrap: anywhere;
}
/*
 * auto-fit en lugar de repeat(var(--cols), 1fr): con un solo servicio la tarjeta
 * mide lo que necesita en vez de estirarse a un tercio de la página.
 */
ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: var(--space-md);
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr));
}
@media (min-width: 768px) {
  .services { padding: var(--space-2xl) var(--space-lg); }
  /* El ancho máximo respeta las columnas que pidió el agente. */
  ul { max-width: calc(var(--cols) * 20rem + (var(--cols) - 1) * var(--space-md)); }
}
li {
  min-width: 0;
  padding: var(--space-md);
  border: var(--border-subtle);
  border-radius: var(--radius-inner);
  background: var(--color-surface-muted);
  box-shadow: var(--elevation-sm);
}
h3 {
  margin: 0 0 var(--space-xs);
  color: var(--color-ink);
  font-size: var(--text-lg);
  overflow-wrap: anywhere;
}
p {
  margin: 0;
  color: var(--color-ink-soft);
  font-size: var(--text-base);
  overflow-wrap: anywhere;
}
</style>
