<script setup lang="ts">
import { projects } from '~/data/profile'

// The first and last illustrated projects are full width, the two between them sit side by side.
const pictured = projects.filter(p => p.visual)
const compact = projects.filter(p => !p.visual)
</script>

<template>
  <section id="work" class="band">
    <div class="wrap">
      <h2>Products I’ve helped build</h2>
      <p class="lead">Client and product work from Alian Software, with what I did on each one.</p>

      <div class="grid">
        <article
          v-for="(p, i) in [...pictured, ...compact]"
          :key="p.name"
          class="card project reveal"
          :class="{ wide: p.visual && (i === 0 || i === pictured.length - 1), flip: i === pictured.length - 1 }"
        >
          <ProjectVisual v-if="p.visual" :project="p" class="pic" />
          <div class="text">
            <p class="kind">{{ p.kind }}</p>
            <h3>{{ p.name }}</h3>
            <p class="summary">{{ p.summary }}</p>
            <ul class="did" :aria-label="`What I did on ${p.name}`">
              <li v-for="c in p.contributions" :key="c"><AppIcon name="check" />{{ c }}</li>
            </ul>
            <ul class="tags" :aria-label="`${p.name} technologies`">
              <li v-for="s in p.stack" :key="s">{{ s }}</li>
            </ul>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; margin-top: 40px; }
.project { display: flex; flex-direction: column; overflow: hidden; }
.wide { grid-column: 1 / -1; display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); }
.project:not(.wide) .pic { flex: none; height: 550px; }
.flip .pic { order: 2; }
.text { display: flex; flex-direction: column; flex: 1; padding: clamp(22px, 3vw, 34px); }
.kind { color: var(--accent); font-size: 0.95rem; }
h3 { margin: 4px 0 10px; font-size: 1.6rem; }
.summary { color: var(--muted); }
.did { display: grid; gap: 9px; margin: 20px 0 24px; }
.did li { display: flex; gap: 10px; line-height: 1.45; }
.did .icon { margin-top: 0.12em; color: var(--accent); }
.tags { margin-top: auto; }

@media (max-width: 860px) {
  .grid, .wide { grid-template-columns: minmax(0, 1fr); }
  .flip .pic { order: 0; }
}
</style>
