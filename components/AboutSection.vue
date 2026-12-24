<script setup lang="ts">
import { about, education, profile, skills } from '~/data/profile'
</script>

<template>
  <section id="about" class="wrap section about">
    <div>
      <h2>Hi, I’m Hargi</h2>
      <p v-for="p in about" :key="p">{{ p }}</p>
      <a class="btn" :href="profile.resumeFile" download><AppIcon name="download" />Download resume</a>
    </div>
    <dl>
      <div v-for="s in skills" :key="s.group"><dt>{{ s.group }}</dt><dd>{{ s.items.join(', ') }}</dd></div>
      <div><dt>Education</dt><dd>{{ education.degree }}, {{ education.school }}, {{ education.period }}</dd></div>
    </dl>
  </section>
</template>

<style scoped>
.about { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 40px clamp(36px, 6vw, 96px); }
p { margin-top: 18px; color: var(--muted); font-size: 1.12rem; }
.btn { margin-top: 26px; }
dl div { display: grid; grid-template-columns: 130px minmax(0, 1fr); gap: 2px 20px; padding: 16px 0; border-top: 1px solid var(--line); }
dl div:last-child { border-bottom: 1px solid var(--line); }
dt { font-weight: 550; }
dd { color: var(--muted); }
@media (max-width: 860px) { .about { grid-template-columns: minmax(0, 1fr); } }
@media (max-width: 420px) { dl div { grid-template-columns: minmax(0, 1fr); } }
</style>
