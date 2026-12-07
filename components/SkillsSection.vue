<script setup lang="ts">
import { skills } from '~/data/profile'
</script>

<template>
  <section id="skills" class="section alt">
    <div class="container">
      <span class="eyebrow">Skills</span>
      <h2 class="section-title">Technical skills</h2>
      <p class="section-lead">Vue.js, React and JavaScript are my core strengths, backed by Node.js APIs and practical AI integration.</p>

      <div class="grid">
        <div v-for="g in skills" :key="g.group" class="card group">
          <h3>{{ g.group }}</h3>
          <ul class="chips">
            <li v-for="s in g.items" :key="s" class="chip">{{ s }}</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.alt { background: var(--surface); border-block: 1px solid var(--border); }
.alt .card { background: var(--bg); box-shadow: none; }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 16px; }
.group h3 { font-size: 1rem; margin-bottom: 14px; }
</style>
