<script setup lang="ts">
import { profile, snapshot } from '~/data/profile'
</script>

<template>
  <section id="top" class="hero">
    <div class="wrap">
      <div class="grid">
        <div class="copy">
          <p class="who"><AppIcon name="pin" />{{ profile.location }}. {{ profile.availability }}.</p>
          <h1>{{ profile.headline }}</h1>
          <p class="tagline">{{ profile.tagline }}</p>
          <div class="actions">
            <a class="btn btn-main" :href="profile.resumeFile" download><AppIcon name="download" class="down" />Download resume</a>
            <a class="btn" href="#work">See my work<AppIcon name="arrow" /></a>
          </div>
        </div>
        <TaskBoard class="board" />
      </div>

      <dl class="snapshot">
        <div v-for="s in snapshot" :key="s.label">
          <dt>{{ s.label }}</dt>
          <dd><strong>{{ s.value }}</strong>{{ s.note }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<style scoped>
.hero {
  padding: clamp(32px, 4.5vw, 60px) var(--gutter) 0;
  background: radial-gradient(60% 75% at 78% 40%, #17405e 0%, rgb(15 37 55 / 0.6) 45%, transparent 100%);
}
.grid { display: grid; grid-template-columns: minmax(0, 11fr) minmax(0, 13fr); gap: clamp(30px, 4vw, 56px); align-items: center; }
.who { display: flex; align-items: center; gap: 8px; color: var(--muted); font-size: 0.98rem; }
.who .icon { color: var(--accent); }
h1 { margin: 16px 0 18px; font-size: clamp(2.25rem, 4.2vw, 3.45rem); line-height: 1.06; letter-spacing: -0.035em; }
.tagline { max-width: 33em; font-size: 1.12rem; color: var(--muted); }
.actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 28px; }

.snapshot { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); margin-top: clamp(32px, 4vw, 52px); border-block: 1px solid var(--line); }
.snapshot div { padding: 20px 24px; border-left: 1px solid var(--line); }
.snapshot div:first-child { padding-left: 0; border: 0; }
dt { color: var(--muted); font-size: 0.94rem; }
dd { color: var(--muted); font-size: 0.94rem; }
dd strong { display: block; color: var(--ink); font-size: 1.3rem; font-weight: 600; letter-spacing: -0.02em; line-height: 1.4; }

@media (prefers-reduced-motion: no-preference) {
  .board { animation: rise 0.7s cubic-bezier(0.2, 0.7, 0.2, 1) both; }
}
@keyframes rise { from { opacity: 0; transform: translateY(24px); } }

@media (max-width: 1000px) { .grid { grid-template-columns: minmax(0, 1fr); } }
@media (max-width: 800px) {
  .snapshot { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .snapshot div { padding: 16px 14px 16px 0; border: 0; }
  .snapshot div:nth-child(-n + 2) { border-bottom: 1px solid var(--line); }
}
</style>
