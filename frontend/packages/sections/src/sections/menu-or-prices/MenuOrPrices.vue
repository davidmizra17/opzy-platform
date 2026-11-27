<script setup lang="ts">
import type { MenuOrPricesProps } from "./definition";

const props = defineProps<MenuOrPricesProps>();
</script>

<template>
  <section class="menu">
    <div class="inner">
      <h2>{{ props.title }}</h2>
      <div v-for="(group, index) in props.groups" :key="group.name ?? index" class="group">
        <h3 v-if="group.name">{{ group.name }}</h3>
        <ul>
          <li v-for="item in group.items" :key="item.name">
            <div class="line">
              <span class="name">{{ item.name }}</span>
              <span v-if="item.price" class="price">{{ item.price }}</span>
            </div>
            <p v-if="item.description">{{ item.description }}</p>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.menu {
  padding: var(--space-xl) var(--space-lg);
  background: var(--color-surface);
}
.inner {
  max-width: var(--page-max);
  margin: 0 auto;
}
@media (min-width: 768px) {
  .menu { padding: var(--space-2xl) var(--space-lg); }
}
h2 {
  font: var(--font-heading);
  color: var(--color-ink);
  margin: 0 0 var(--space-lg);
  overflow-wrap: anywhere;
}
h3 {
  color: var(--color-ink);
  font-size: var(--text-lg);
  margin: 0 0 var(--space-sm);
}
.group + .group { margin-top: var(--space-lg); }
ul {
  list-style: none;
  margin: 0;
  padding: 0;
  max-width: var(--measure);
}
li {
  padding: var(--space-sm) 0;
  border-bottom: var(--border-subtle);
  min-width: 0;
}
.line {
  display: flex;
  justify-content: space-between;
  gap: var(--space-md);
  align-items: baseline;
}
.name {
  color: var(--color-ink);
  font-weight: 600;
  overflow-wrap: anywhere;
}
.price {
  color: var(--color-ink);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
p {
  margin: var(--space-xs) 0 0;
  color: var(--color-ink-soft);
  font-size: var(--text-sm);
  overflow-wrap: anywhere;
}
</style>
