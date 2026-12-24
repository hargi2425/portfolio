<script setup lang="ts">
import { services, steps } from '~/data/profile'
</script>

<template>
  <section id="services" class="wrap section">
    <h2>What I can build for you</h2>
    <ul>
      <li v-for="s in services" :key="s.name">
        <h3>{{ s.name }}</h3>
        <p>{{ s.text }}</p>
        <p class="proof">Built before: {{ s.proof }}</p>
      </li>
    </ul>
    <div class="how">
      <h2>How we’d work together</h2>
      <ol>
        <li v-for="(s, i) in steps" :key="s.name"><span aria-hidden="true">{{ i + 1 }}</span><h3>{{ s.name }}</h3><p>{{ s.text }}</p></li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
ul { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 clamp(32px, 6vw, 88px); margin-top: clamp(28px, 3.6vw, 48px); }
ul li { padding: 28px 0 34px; border-top: 1px solid var(--line); }
ul h3 { margin-bottom: 8px; font-size: clamp(1.4rem, 2.2vw, 1.75rem); letter-spacing: -0.035em; }
p { color: var(--muted); }
.proof { margin-top: 10px; color: var(--ink); }

.how { margin-top: clamp(56px, 7vw, 96px); padding: clamp(28px, 5vw, 68px); border-radius: var(--round); background: var(--soft); }
.how h2 { font-size: clamp(1.7rem, 3vw, 2.4rem); }
ol { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 32px clamp(20px, 2.6vw, 36px); margin-top: clamp(32px, 4vw, 52px); }
ol li { position: relative; }
ol span { position: relative; z-index: 1; display: grid; place-items: center; width: 40px; height: 40px; border-radius: 50%; background: var(--ink); color: #fff; font-weight: 550; }
ol li:not(:last-child)::before { content: ''; position: absolute; top: 20px; left: 52px; right: calc(-1 * clamp(20px, 2.6vw, 36px) + 12px); height: 1px; background: #bcc3ce; }
ol h3 { margin: 20px 0 6px; }

@media (max-width: 860px) {
  ol { grid-template-columns: minmax(0, 1fr); gap: 28px; }
  ol li { padding-left: 60px; }
  ol span { position: absolute; top: 0; left: 0; }
  ol li:not(:last-child)::before { top: 50px; bottom: -18px; left: 20px; right: auto; width: 1px; height: auto; }
  ol h3 { margin-top: 6px; }
}
@media (max-width: 640px) { ul { grid-template-columns: minmax(0, 1fr); } }
</style>
