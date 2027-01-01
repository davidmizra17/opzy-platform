<script setup lang="ts">
import type { TestimonialsProps } from "./definition";

const props = defineProps<TestimonialsProps>();
</script>

<template>
  <section class="testimonials" :class="{ single: props.items.length === 1 }">
    <div class="inner">
      <h2 v-if="props.title">{{ props.title }}</h2>
      <div class="items">
        <figure v-for="item in props.items" :key="item.author">
          <blockquote>{{ item.quote }}</blockquote>
          <figcaption>
            {{ item.author }}
            <span v-if="item.role" class="role">{{ item.role }}</span>
          </figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>

<style scoped>
.testimonials {
  padding: var(--space-xl) var(--space-lg);
  background: var(--color-surface-muted);
}
.inner {
  max-width: var(--page-max);
  margin: 0 auto;
}
@media (min-width: 768px) {
  .testimonials { padding: var(--space-2xl) var(--space-lg); }
}
h2 {
  font: var(--font-heading);
  color: var(--color-ink);
  margin: 0 0 var(--space-lg);
  overflow-wrap: anywhere;
}
.items {
  display: grid;
  gap: var(--space-md);
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr));
}
/* Un solo testimonio se centra: tres columnas con una tarjeta se ven rotas. */
.single .items {
  grid-template-columns: minmax(0, var(--measure));
  justify-content: center;
}
figure {
  margin: 0;
  min-width: 0;
  padding: var(--space-md);
  background: var(--color-surface);
  border: var(--border-subtle);
  border-radius: var(--radius-inner);
  box-shadow: var(--elevation-sm);
}
blockquote {
  margin: 0 0 var(--space-sm);
  color: var(--color-ink);
  overflow-wrap: anywhere;
}
figcaption {
  color: var(--color-ink-soft);
  font-size: var(--text-sm);
  overflow-wrap: anywhere;
}
.role::before { content: " · "; }
</style>
