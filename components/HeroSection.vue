<script setup lang="ts">
import { profile } from '~/data/profile'
</script>

<template>
  <section id="top" class="wrap hero">
    <h1>{{ profile.headline }}</h1>
    <div>
      <p>{{ profile.tagline }}</p>
      <div class="buttons">
        <a class="btn btn-main" href="#contact">Start a project</a>
        <a class="btn" href="#projects">See my work</a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero { display: grid; grid-template-columns: minmax(0, 1.6fr) minmax(0, 1fr); gap: 28px clamp(32px, 5vw, 72px); align-items: end; padding-block: clamp(40px, 5.4vw, 76px) clamp(36px, 4.4vw, 60px); }
h1 { font-size: clamp(2.6rem, 5.5vw, 4.6rem); line-height: 1.04; letter-spacing: -0.05em; }
p { margin-bottom: 24px; color: var(--muted); font-size: 1.12rem; }
@media (max-width: 860px) { .hero { grid-template-columns: minmax(0, 1fr); } }
</style>
