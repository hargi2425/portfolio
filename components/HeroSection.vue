<script setup lang="ts">
import { profile, highlights } from '~/data/profile'

const primaryStack = ['Vue.js 3', 'React.js', 'Nuxt.js', 'Next.js', 'Node.js', 'TypeScript', 'AI Integration']
</script>

<template>
  <section id="top" class="hero">
    <div class="container">
      <p class="status"><span class="dot" aria-hidden="true" />{{ profile.availability }}</p>
      <h1 class="name">{{ profile.name }}</h1>
      <p class="role">{{ profile.role }}</p>
      <p class="tagline">{{ profile.tagline }}</p>

      <ul class="chips stack" aria-label="Core stack">
        <li v-for="s in primaryStack" :key="s" class="chip">{{ s }}</li>
      </ul>

      <div class="actions">
        <a class="btn btn-primary" :href="profile.resumeFile" download>Download Resume</a>
        <a class="btn btn-ghost" href="#contact">Get in touch</a>
      </div>

      <dl class="stats">
        <div v-for="h in highlights" :key="h.label" class="stat">
          <dt>{{ h.label }}</dt>
          <dd>{{ h.value }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<style scoped>
.hero {
  padding: 88px 0 64px;
  background:
    radial-gradient(1000px 400px at 85% -10%, var(--accent-soft), transparent 60%),
    var(--bg);
}
.status {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 20px;
  padding: 6px 14px;
  border-radius: 999px;
  font-size: 0.85rem;
  font-weight: 500;
  background: var(--surface);
  border: 1px solid var(--border);
  color: var(--muted);
}
.dot { width: 8px; height: 8px; border-radius: 50%; background: #22a06b; }
.name { font-size: clamp(2.4rem, 6vw, 3.6rem); letter-spacing: -0.02em; }
.role { font-size: clamp(1.1rem, 2.4vw, 1.35rem); font-weight: 600; color: var(--accent); margin: 10px 0 16px; }
.tagline { max-width: 640px; font-size: 1.1rem; color: var(--muted); margin: 0 0 24px; }
.stack { margin-bottom: 28px; }
.actions { display: flex; flex-wrap: wrap; gap: 12px; margin-bottom: 48px; }
.stats {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
  margin: 0;
  max-width: 640px;
}
.stat {
  display: flex;
  flex-direction: column-reverse;
  padding: 16px 18px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
}
.stat dd { margin: 0; font-size: 1.6rem; font-weight: 700; color: var(--text); }
.stat dt { font-size: 0.85rem; color: var(--muted); }

@media (max-width: 560px) {
  .hero { padding: 56px 0 48px; }
  .stats { gap: 10px; }
  .stat { padding: 12px; }
  .stat dd { font-size: 1.3rem; }
  .stat dt { font-size: 0.78rem; line-height: 1.35; }
}
</style>
