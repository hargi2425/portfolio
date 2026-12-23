<script setup lang="ts">
import { education, experience } from '~/data/profile'
</script>

<template>
  <section id="experience" class="band exp">
    <div class="wrap">
      <h2>Experience</h2>
      <ol class="timeline">
        <li>
          <p class="when">{{ experience.period }}</p>
          <div class="body">
            <h3>{{ experience.title }}</h3>
            <p class="place">{{ experience.company }}, {{ experience.location }}</p>
            <p class="summary">{{ experience.summary }}</p>
            <dl>
              <div v-for="g in experience.groups" :key="g.title"><dt>{{ g.title }}</dt><dd>{{ g.text }}</dd></div>
            </dl>
          </div>
        </li>
        <li>
          <p class="when">{{ education.period }}</p>
          <div class="body">
            <h3>{{ education.degree }}</h3>
            <p class="place">{{ education.school }}</p>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.exp { background: #0d1219; border-block: 1px solid var(--line); }
.timeline { margin-top: 40px; }
.timeline > li { display: grid; grid-template-columns: 210px minmax(0, 1fr); }
.when { max-width: 185px; padding: 3px 24px 0 0; text-wrap: balance; color: var(--muted); }
.body { position: relative; padding: 0 0 52px clamp(26px, 4vw, 48px); border-left: 1px solid var(--line-strong); }
.body::before { content: ''; position: absolute; top: 9px; left: -7px; width: 13px; height: 13px; border: 3px solid #0d1219; border-radius: 50%; background: var(--accent); box-shadow: 0 0 0 1px var(--accent); }
.timeline > li:last-child .body { padding-bottom: 0; }
h3 { font-size: 1.5rem; }
.place { margin-top: 4px; color: var(--accent); }
.summary { margin-top: 14px; font-size: 1.1rem; }
dl { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 22px 40px; margin-top: 26px; }
dt { font-weight: 600; }
dd { color: var(--muted); }

@media (max-width: 860px) {
  .timeline > li { grid-template-columns: minmax(0, 1fr); }
  .when { max-width: none; padding: 0 0 6px 26px; border-left: 1px solid var(--line-strong); }
  .timeline > li:first-child .when { border-image: linear-gradient(transparent 60%, var(--line-strong) 60%) 1; }
}
@media (max-width: 620px) { dl { grid-template-columns: minmax(0, 1fr); gap: 16px; } }
</style>
