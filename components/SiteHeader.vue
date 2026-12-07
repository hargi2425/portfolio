<script setup lang="ts">
import { profile } from '~/data/profile'

const open = ref(false)
const links = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
]
</script>

<template>
  <header class="header">
    <div class="container bar">
      <a href="#top" class="brand" @click="open = false">{{ profile.name }}</a>

      <button
        class="menu-btn"
        :aria-expanded="open"
        aria-controls="site-nav"
        aria-label="Toggle navigation"
        @click="open = !open"
      >
        <span /><span /><span />
      </button>

      <nav id="site-nav" class="nav" :class="{ open }" aria-label="Main">
        <a v-for="l in links" :key="l.href" :href="l.href" @click="open = false">{{ l.label }}</a>
        <a class="btn btn-primary nav-cta" :href="profile.resumeFile" download>Resume</a>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 50;
  background: color-mix(in srgb, var(--bg) 85%, transparent);
  backdrop-filter: saturate(180%) blur(10px);
  border-bottom: 1px solid var(--border);
}
.bar { display: flex; align-items: center; justify-content: space-between; height: 64px; }
.brand { font-weight: 700; font-size: 1.1rem; color: var(--text); }
.brand:hover { text-decoration: none; color: var(--accent); }
.nav { display: flex; align-items: center; gap: 24px; }
.nav a:not(.btn) { color: var(--muted); font-weight: 500; font-size: 0.95rem; }
.nav a:not(.btn):hover { color: var(--accent); text-decoration: none; }
.nav-cta { padding: 8px 16px; }
.menu-btn { display: none; }

@media (max-width: 760px) {
  .menu-btn {
    display: flex;
    flex-direction: column;
    gap: 5px;
    background: none;
    border: 0;
    padding: 10px;
    cursor: pointer;
  }
  .menu-btn span { display: block; width: 22px; height: 2px; background: var(--text); border-radius: 2px; }
  .nav {
    display: none;
    position: absolute;
    top: 64px;
    left: 0;
    right: 0;
    flex-direction: column;
    align-items: stretch;
    gap: 4px;
    padding: 12px 20px 20px;
    background: var(--surface);
    border-bottom: 1px solid var(--border);
  }
  .nav.open { display: flex; }
  .nav a:not(.btn) { padding: 10px 0; }
  .nav-cta { justify-content: center; margin-top: 8px; }
}
</style>
