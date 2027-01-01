<script setup lang="ts">
import type { GalleryProps } from "./definition";

const props = defineProps<GalleryProps>();
</script>

<template>
  <!-- Sin fotos no se dibuja nada: una galería vacía se ve peor que ninguna. -->
  <section v-if="props.imageIds.length" class="gallery" :class="props.layout">
    <div class="inner">
      <h2 v-if="props.title">{{ props.title }}</h2>
      <div class="items">
        <div
          v-for="id in props.imageIds"
          :key="id"
          class="item"
          :data-image="id"
          aria-hidden="true"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.gallery {
  padding: var(--space-xl) var(--space-lg);
}
.inner {
  max-width: var(--page-max);
  margin: 0 auto;
}
@media (min-width: 768px) {
  .gallery { padding: var(--space-2xl) var(--space-lg); }
}
h2 {
  font: var(--font-heading);
  color: var(--color-ink);
  margin: 0 0 var(--space-lg);
  overflow-wrap: anywhere;
}
.items {
  display: grid;
  gap: var(--space-sm);
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 12rem), 1fr));
}
.strip .items {
  display: flex;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
}
.strip .item {
  flex: 0 0 min(80%, 18rem);
  scroll-snap-align: start;
}
.item {
  aspect-ratio: 1 / 1;
  border-radius: var(--radius-inner);
  background: var(--color-surface-muted);
  box-shadow: var(--elevation-sm);
}
</style>
