<script setup lang="ts">
import { experience } from '~/data/profile'
</script>

<template>
  <section id="experience" class="section">
    <div class="container">
      <span class="eyebrow">Experience</span>
      <h2 class="section-title">Where I work</h2>
      <p class="section-lead">Nearly 5 years building SaaS, web and mobile products for international clients.</p>

      <article class="card job">
        <header class="job-head">
          <div>
            <h3>{{ experience.title }}</h3>
            <p class="company">{{ experience.company }} · {{ experience.location }}</p>
          </div>
          <span class="period">{{ experience.period }}</span>
        </header>
        <ul class="list">
          <li v-for="p in experience.points" :key="p">{{ p }}</li>
        </ul>
      </article>
    </div>
  </section>
</template>

<style scoped>
.job { border-left: 4px solid var(--accent); }
.job-head { display: flex; justify-content: space-between; gap: 16px; flex-wrap: wrap; margin-bottom: 16px; }
.job-head h3 { font-size: 1.2rem; }
.company { margin: 4px 0 0; color: var(--muted); }
.period {
  align-self: flex-start;
  font-size: 0.85rem;
  font-weight: 600;
  padding: 4px 12px;
  border-radius: 999px;
  background: var(--accent-soft);
  color: var(--accent);
  white-space: nowrap;
}
</style>
