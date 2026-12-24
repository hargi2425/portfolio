<script setup lang="ts">
import { profile } from '~/data/profile'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="wrap">
    <p>© {{ year }} {{ profile.name }}</p>
    <p>{{ profile.location }}</p>
    <a href="#top">Back to top</a>
  </footer>
</template>

<style scoped>
footer { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 4px 28px; padding-block: 28px 36px; color: var(--muted); font-size: 0.95rem; }
a { padding: 10px 0; color: var(--ink); }
</style>
