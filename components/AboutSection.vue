<script setup lang="ts">
import { about, strengths } from '~/data/profile'
</script>

<template>
  <section id="about" class="band">
    <div class="wrap grid">
      <div class="intro">
        <h2>Strong on the frontend, comfortable across the stack</h2>
        <p v-for="p in about" :key="p" class="lead">{{ p }}</p>
      </div>
      <ul class="strengths" aria-label="Engineering strengths">
        <li v-for="s in strengths" :key="s.title" class="reveal">
          <AppIcon :name="s.icon" />
          <h3>{{ s.title }}</h3>
          <p>{{ s.text }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.grid { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: clamp(36px, 6vw, 84px); align-items: start; }
.strengths { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 34px 36px; }
.strengths .icon { width: 26px; height: 26px; color: var(--accent); }
h3 { margin: 10px 0 6px; font-size: 1.15rem; }
.strengths p { color: var(--muted); font-size: 1rem; }

@media (min-width: 1001px) { .intro { position: sticky; top: 108px; } }
@media (max-width: 1000px) { .grid { grid-template-columns: minmax(0, 1fr); } }
@media (max-width: 520px) { .strengths { grid-template-columns: minmax(0, 1fr); gap: 26px; } }
</style>
