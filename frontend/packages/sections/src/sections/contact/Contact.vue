<script setup lang="ts">
import type { ContactProps } from "./definition";

const props = defineProps<ContactProps>();
</script>

<template>
  <section class="contact">
    <div class="inner">
      <h2>{{ props.title }}</h2>
      <dl>
        <template v-if="props.whatsapp"><dt>WhatsApp</dt><dd>{{ props.whatsapp }}</dd></template>
        <template v-if="props.phone"><dt>Teléfono</dt><dd>{{ props.phone }}</dd></template>
        <template v-if="props.address"><dt>Dirección</dt><dd>{{ props.address }}</dd></template>
        <template v-if="props.hours"><dt>Horario</dt><dd>{{ props.hours }}</dd></template>
      </dl>
    </div>
  </section>
</template>

<style scoped>
.contact {
  padding: var(--space-xl) var(--space-lg);
  background: var(--color-surface-muted);
  border-top: var(--border-subtle);
}
.inner {
  max-width: var(--page-max);
  margin: 0 auto;
}
h2 {
  font: var(--font-heading);
  color: var(--color-ink);
  margin: 0 0 var(--space-md);
  overflow-wrap: anywhere;
}
dl {
  display: grid;
  grid-template-columns: max-content minmax(0, 1fr);
  gap: var(--space-xs) var(--space-md);
  margin: 0;
  max-width: var(--measure);
}
dt {
  color: var(--color-ink-soft);
  font-size: var(--text-sm);
}
dd {
  margin: 0;
  min-width: 0;
  color: var(--color-ink);
  font-size: var(--text-base);
  overflow-wrap: anywhere;
}
</style>
