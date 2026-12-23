<script setup lang="ts">
import { profile } from '~/data/profile'

const year = new Date().getFullYear()
</script>

<template>
  <footer>
    <div class="wrap row">
      <p>© {{ year }} {{ profile.name }}, {{ profile.role }}</p>
      <p>Built with Nuxt and Vue</p>
      <a href="#top">Back to top</a>
    </div>
  </footer>
</template>

<style scoped>
footer { padding: 22px var(--gutter); border-top: 1px solid var(--line); color: var(--muted); font-size: 0.95rem; }
.row { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 4px 24px; }
a { padding: 10px 0; color: var(--ink); }
</style>
