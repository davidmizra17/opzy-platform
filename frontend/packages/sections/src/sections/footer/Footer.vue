<script setup lang="ts">
import { computed } from "vue";
import type { FooterProps } from "./definition";

const props = defineProps<FooterProps>();

const hasContact = computed(
  () => Boolean(props.contact?.whatsapp || props.contact?.phone || props.contact?.email),
);
</script>

<template>
  <footer class="footer">
    <div class="inner">
      <p class="name">{{ props.businessName }}</p>

      <ul v-if="props.links?.length">
        <li v-for="link in props.links" :key="link.href">
          <a :href="link.href">{{ link.label }}</a>
        </li>
      </ul>

      <dl v-if="hasContact">
        <template v-if="props.contact?.whatsapp"><dt>WhatsApp</dt><dd>{{ props.contact.whatsapp }}</dd></template>
        <template v-if="props.contact?.phone"><dt>Teléfono</dt><dd>{{ props.contact.phone }}</dd></template>
        <template v-if="props.contact?.email"><dt>Correo</dt><dd>{{ props.contact.email }}</dd></template>
      </dl>

      <p v-if="props.note" class="note">{{ props.note }}</p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  padding: var(--space-xl) var(--space-lg);
  background: var(--color-surface-muted);
  border-top: var(--border-subtle);
}
.inner {
  max-width: var(--page-max);
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}
.name {
  margin: 0;
  color: var(--color-ink);
  font-weight: 600;
  overflow-wrap: anywhere;
}
ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-md);
}
li a {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  color: var(--color-brand);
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
  overflow-wrap: anywhere;
}
.note {
  margin: 0;
  color: var(--color-ink-soft);
  font-size: var(--text-sm);
  max-width: var(--measure);
  overflow-wrap: anywhere;
}
</style>
