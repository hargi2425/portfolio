<script setup lang="ts">
import { about, education } from '~/data/profile'

const aiPoints = [
  'OpenAI API integration for AI-powered workflow and chatbot features',
  'Google Gemini API: an AI question-and-answer form, and translation of hotel room content',
  'Prompt engineering and prompt optimization',
  'Translation caching to avoid repeated API calls',
]
</script>

<template>
  <section id="about" class="section">
    <div class="container grid">
      <div>
        <span class="eyebrow">About</span>
        <h2 class="section-title">Frontend first, full stack when it counts</h2>
        <p v-for="(p, i) in about" :key="i" class="para">{{ p }}</p>
        <p class="edu">
          <strong>{{ education.degree }}</strong><br>
          {{ education.school }} · {{ education.period }}
        </p>
      </div>

      <aside class="card ai" aria-labelledby="ai-title">
        <h3 id="ai-title">Practical AI integration</h3>
        <p class="ai-lead">An added strength on top of my frontend work — AI features shipped inside real products.</p>
        <ul class="list">
          <li v-for="a in aiPoints" :key="a">{{ a }}</li>
        </ul>
      </aside>
    </div>
  </section>
</template>

<style scoped>
.grid { display: grid; grid-template-columns: 1.4fr 1fr; gap: 40px; align-items: start; }
.para { color: var(--muted); margin: 16px 0 0; }
.edu { margin-top: 24px; font-size: 0.95rem; color: var(--muted); }
.edu strong { color: var(--text); }
.ai { border-top: 4px solid var(--accent); }
.ai h3 { font-size: 1.15rem; margin-bottom: 6px; }
.ai-lead { color: var(--muted); font-size: 0.95rem; margin: 0 0 14px; }

@media (max-width: 820px) { .grid { grid-template-columns: 1fr; } }
</style>
