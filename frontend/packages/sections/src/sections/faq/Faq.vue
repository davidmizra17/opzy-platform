<script setup lang="ts">
import type { FaqProps } from "./definition";

const props = defineProps<FaqProps>();
</script>

<template>
  <section class="faq">
    <div class="inner">
      <h2 v-if="props.title">{{ props.title }}</h2>
      <!-- details/summary nativos: la página publicada no lleva JavaScript. -->
      <details v-for="(item, index) in props.items" :key="item.question" :open="index === 0">
        <summary>{{ item.question }}</summary>
        <p>{{ item.answer }}</p>
      </details>
    </div>
  </section>
</template>

<style scoped>
.faq {
  padding: var(--space-xl) var(--space-lg);
}
.inner {
  max-width: var(--page-max);
  margin: 0 auto;
}
@media (min-width: 768px) {
  .faq { padding: var(--space-2xl) var(--space-lg); }
}
h2 {
  font: var(--font-heading);
  color: var(--color-ink);
  margin: 0 0 var(--space-lg);
  overflow-wrap: anywhere;
}
details {
  max-width: var(--measure);
  border-bottom: var(--border-subtle);
}
summary {
  display: flex;
  align-items: center;
  min-height: 44px;
  padding: var(--space-sm) 0;
  color: var(--color-ink);
  font-weight: 600;
  cursor: pointer;
  overflow-wrap: anywhere;
}
summary:focus-visible {
  outline: 2px solid var(--color-brand);
  outline-offset: 2px;
}
p {
  margin: 0 0 var(--space-md);
  color: var(--color-ink-soft);
  overflow-wrap: anywhere;
}
</style>
