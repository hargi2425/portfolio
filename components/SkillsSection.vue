<script setup lang="ts">
import { skills } from '~/data/profile'
</script>

<template>
  <section id="skills" class="band">
    <div class="wrap">
      <h2>Technical skills</h2>
      <dl>
        <div v-for="g in skills" :key="g.group">
          <dt><AppIcon :name="g.icon" />{{ g.group }}</dt>
          <dd><ul><li v-for="s in g.items" :key="s">{{ s }}</li></ul></dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<style scoped>
dl { margin-top: 32px; }
dl > div { display: grid; grid-template-columns: 210px minmax(0, 1fr); gap: 10px 24px; padding: 20px 0; border-top: 1px solid var(--line); transition: border-color 0.2s; }
dl > div:hover { border-color: var(--line-strong); }
dl > div:last-child { border-bottom: 1px solid var(--line); }
dt { display: flex; align-items: center; gap: 11px; align-self: start; padding-top: 2px; color: var(--muted); }
dt .icon { color: var(--accent); }
ul { display: flex; flex-wrap: wrap; gap: 4px 26px; font-size: 1.18rem; font-weight: 550; }

@media (max-width: 700px) { dl > div { grid-template-columns: minmax(0, 1fr); } ul { gap: 2px 20px; font-size: 1.08rem; } }
</style>
