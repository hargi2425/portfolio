<script setup lang="ts">
import { products } from '~/data/profile'
</script>

<template>
  <section id="projects" class="wrap grid" aria-labelledby="projects-title">
    <h2 id="projects-title" class="sr-only">Projects</h2>
    <article v-for="p in products" :id="p.id" :key="p.id" :class="p.id">
      <div class="stage" :style="{ background: p.surface }">
        <div class="shot"><img :src="`/work/${p.id}.webp`" :alt="p.alt" width="1800" height="1125" :loading="p.id === 'citewell' ? 'eager' : 'lazy'" decoding="async"></div>
      </div>
      <div class="caption">
        <div>
          <h3>{{ p.name }}</h3>
          <p>{{ p.summary }}</p>
          <p class="stack">{{ p.stack }}</p>
        </div>
        <div v-if="p.live" class="buttons">
          <a class="btn btn-main" :href="p.live" target="_blank" rel="noopener" :aria-label="`Try ${p.name} live`">Try it live<AppIcon name="external" /></a>
          <a class="btn" :href="p.code" target="_blank" rel="noopener" :aria-label="`View the code of ${p.name}`">View code</a>
        </div>
      </div>
    </article>
  </section>
</template>

<style scoped>
.grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: clamp(56px, 7vw, 92px); }
.stage { aspect-ratio: 16 / 7.9; padding: 5.4% 5.4% 0; overflow: hidden; border-radius: var(--round); }
.shot { overflow: hidden; border-radius: clamp(8px, 1.3vw, 16px); box-shadow: 0 1px 3px rgb(17 32 58 / 0.14), 0 40px 80px -24px rgb(17 32 58 / 0.4); }
.shot img { width: 100%; }

.caption { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: start; gap: 18px 32px; padding-top: 24px; }
.caption > div:first-child { flex: 1 1 300px; max-width: 36em; }
h3 { margin-bottom: 6px; font-size: 1.55rem; letter-spacing: -0.035em; }
.caption p { color: var(--muted); }
.caption .stack { margin-top: 8px; font-size: 0.95rem; }

@media (prefers-reduced-motion: no-preference) {
  .citewell .shot { animation: rise 0.9s cubic-bezier(0.2, 0.8, 0.2, 1) both; }
}
@keyframes rise { from { transform: translateY(46px); opacity: 0; } }

@media (max-width: 560px) {
  .stage { aspect-ratio: auto; height: 330px; padding: 28px 0 0; }
  .form-builder .shot { width: 620px; margin-left: 28px; }
  /* On a phone, show the readable half: the answer and the sentence it came from */
  .citewell .shot { width: 660px; margin-left: calc(100% - 660px - 14px); }
}
</style>
