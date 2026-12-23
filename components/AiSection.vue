<script setup lang="ts">
import { aiWork, formBuilder as fb } from '~/data/profile'
</script>

<template>
  <section id="ai" class="band ai">
    <div class="wrap">
      <h2>AI features that hold up in real products</h2>
      <p class="lead">I’ve worked with the OpenAI and Google Gemini APIs in client products, and built a tool of my own to go further.</p>

      <article class="builder card reveal">
        <div class="intro">
          <div>
            <p class="kind">Personal project</p>
            <h3>{{ fb.name }}</h3>
            <p class="summary">{{ fb.summary }}</p>
          </div>
          <div class="links">
            <a class="btn btn-main" :href="fb.live" target="_blank" rel="noopener">Try it live<AppIcon name="external" /></a>
            <a class="btn" :href="fb.code" target="_blank" rel="noopener">View code<AppIcon name="external" /></a>
          </div>
        </div>
        <div class="shot"><img :src="fb.image" :alt="fb.imageAlt" width="1280" height="800" loading="lazy" decoding="async"></div>
        <ol class="steps">
          <li v-for="s in fb.steps" :key="s.title"><h4>{{ s.title }}</h4><p>{{ s.text }}</p></li>
        </ol>
        <ul class="tags" aria-label="AI Form Builder technologies"><li v-for="s in fb.stack" :key="s">{{ s }}</li></ul>
      </article>

      <ul class="work">
        <li v-for="w in aiWork" :key="w.title" class="card reveal">
          <AppIcon :name="w.icon" />
          <h3>{{ w.title }}</h3>
          <p class="where">{{ w.where }}</p>
          <p>{{ w.text }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.ai { background: linear-gradient(#0d141c, var(--bg)); border-top: 1px solid var(--line); }
.builder { margin-top: 40px; padding: clamp(22px, 3vw, 36px); }
.intro { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: end; gap: 20px 40px; }
.intro > div:first-child { flex: 1 1 380px; max-width: 38em; }
.kind, .where { color: var(--accent); font-size: 0.95rem; }
.intro h3 { margin: 4px 0 10px; font-size: 1.8rem; }
.summary { color: var(--muted); font-size: 1.08rem; }
.links { display: flex; flex-wrap: wrap; gap: 12px; }
.shot { height: clamp(230px, 40vw, 480px); margin: 28px 0; overflow: hidden; border: 1px solid var(--line-strong); border-radius: 12px; }
.shot img { width: 100%; min-height: 100%; object-fit: cover; object-position: left top; }
.steps { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 26px; margin-bottom: 28px; }
.steps li { position: relative; padding-top: 24px; }
.steps li::before { content: ''; position: absolute; top: 4px; left: 0; width: 9px; height: 9px; border-radius: 50%; background: var(--accent); }
.steps li::after { content: ''; position: absolute; top: 8px; left: 18px; right: -18px; height: 1px; background: var(--line-strong); }
.steps li:last-child::after { display: none; }
.steps h4 { margin-bottom: 6px; font-size: 1.1rem; }
.steps p { color: var(--muted); font-size: 0.97rem; line-height: 1.5; }
.work { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; margin-top: 20px; }
.work li { padding: 26px; }
.work .icon { width: 26px; height: 26px; color: var(--accent); }
.work h3 { margin: 14px 0 4px; }
.work p:last-child { margin-top: 10px; color: var(--muted); }

@media (max-width: 860px) {
  .steps { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .steps li:nth-child(even)::after { display: none; }
  .work { grid-template-columns: minmax(0, 1fr); }
}
@media (max-width: 520px) {
  .steps { grid-template-columns: minmax(0, 1fr); gap: 18px; }
  .steps li { padding: 0 0 0 24px; }
  .steps li::before { top: 7px; }
  .steps li::after, .steps li:nth-child(even)::after { display: block; top: 22px; bottom: -20px; left: 4px; right: auto; width: 1px; height: auto; }
  .steps li:last-child::after { display: none; }
  .shot img { width: 640px; max-width: none; }
}
</style>
