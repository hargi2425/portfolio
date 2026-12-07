<script setup lang="ts">
import { profile } from '~/data/profile'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <div class="container row">
      <p>© {{ year }} {{ profile.name }}</p>
      <p>Built with Nuxt.js &amp; Vue 3</p>
    </div>
  </footer>
</template>

<style scoped>
.footer { border-top: 1px solid var(--border); padding: 24px 0; font-size: 0.9rem; color: var(--muted); }
.row { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 8px; }
.row p { margin: 0; }
</style>
