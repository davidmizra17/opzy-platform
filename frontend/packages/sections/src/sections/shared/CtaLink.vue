<script setup lang="ts">
import type { Cta } from "./cta";

defineProps<{ cta: Cta }>();
</script>

<template>
  <a class="cta" :data-action="cta.action">{{ cta.label }}</a>
</template>

<style scoped>
.cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  padding: var(--space-sm) var(--space-md);
  border-radius: var(--radius);
  background: var(--color-brand);
  color: var(--color-on-brand);
  font-weight: 600;
  text-decoration: none;
}
</style>
