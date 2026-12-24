<script setup lang="ts">
import { experience, projects } from '~/data/profile'
</script>

<template>
  <section id="work" class="wrap section split">
    <div class="intro">
      <h2>Nearly 5 years of product work</h2>
      <p class="lead">{{ experience.title }} at {{ experience.company }}, {{ experience.period }}. {{ experience.summary }}</p>
    </div>
    <div class="list">
      <details v-for="(p, i) in projects" :key="p.name" name="work" :open="i === 0">
        <summary><span><h3>{{ p.name }}</h3><span class="what">{{ p.summary }}</span></span><i aria-hidden="true" /></summary>
        <ul><li v-for="c in p.contributions" :key="c"><AppIcon name="check" />{{ c }}</li></ul>
        <p class="stack">{{ p.stack.join(', ') }}</p>
      </details>
    </div>
  </section>
</template>

<style scoped>
.split { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 40px clamp(36px, 6vw, 96px); align-items: start; }
.intro { position: sticky; top: 110px; }
details { border-bottom: 1px solid var(--line); }
details:first-child { border-top: 1px solid var(--line); }
summary { display: flex; justify-content: space-between; align-items: start; gap: 24px; padding: 24px 0; cursor: pointer; list-style: none; }
summary::-webkit-details-marker { display: none; }
.what { display: block; margin-top: 4px; color: var(--muted); }
i { flex: none; position: relative; width: 32px; height: 32px; border-radius: 10px; background: var(--soft); transition: background 0.2s; }
i::before, i::after { content: ''; position: absolute; top: 15px; left: 10px; width: 12px; height: 2px; border-radius: 1px; background: var(--ink); transition: rotate 0.25s; }
i::after { rotate: 90deg; }
summary:hover i { background: #e2e6ec; }
[open] i::after { rotate: 0deg; }
ul { display: grid; gap: 10px; }
li { display: flex; gap: 12px; line-height: 1.5; }
li .icon { margin-top: 0.15em; color: #2f5fe0; stroke-width: 2.25; }
.stack { margin-top: 16px; padding-bottom: 28px; color: var(--muted); font-size: 0.95rem; }
@media (max-width: 860px) { .split { grid-template-columns: minmax(0, 1fr); } .intro { position: static; } }
</style>
