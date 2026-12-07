<script setup lang="ts">
import { projects } from '~/data/profile'

const featured = projects.filter(p => p.featured)
const others = projects.filter(p => !p.featured)
</script>

<template>
  <section id="projects" class="section alt">
    <div class="container">
      <span class="eyebrow">Projects</span>
      <h2 class="section-title">Selected work</h2>
      <p class="section-lead">Client and product work built at Alian Software.</p>

      <div class="featured">
        <article v-for="p in featured" :key="p.name" class="card project">
          <p class="kind">{{ p.kind }}</p>
          <h3>{{ p.name }}</h3>
          <ul class="list">
            <li v-for="pt in p.points" :key="pt">{{ pt }}</li>
          </ul>
          <ul class="chips" :aria-label="`${p.name} tech stack`">
            <li v-for="s in p.stack" :key="s" class="chip">{{ s }}</li>
          </ul>
        </article>
      </div>

      <div class="others">
        <article v-for="p in others" :key="p.name" class="card project small">
          <p class="kind">{{ p.kind }}</p>
          <h3>{{ p.name }}</h3>
          <ul class="list">
            <li v-for="pt in p.points" :key="pt">{{ pt }}</li>
          </ul>
          <ul class="chips" :aria-label="`${p.name} tech stack`">
            <li v-for="s in p.stack" :key="s" class="chip">{{ s }}</li>
          </ul>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.alt { background: var(--surface); border-block: 1px solid var(--border); }
.alt .card { background: var(--bg); box-shadow: none; }
.featured { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; margin-bottom: 20px; }
.others { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 20px; }
.project { display: flex; flex-direction: column; }
.project h3 { font-size: 1.2rem; margin-bottom: 12px; }
.project.small h3 { font-size: 1.05rem; }
.project .list { flex: 1; margin-bottom: 18px; color: var(--muted); font-size: 0.95rem; }
.kind {
  margin: 0 0 6px;
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--accent);
}
.project .chip { font-size: 0.78rem; padding: 3px 10px; }

@media (max-width: 820px) { .featured { grid-template-columns: 1fr; } }
</style>
