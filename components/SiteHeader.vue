<script setup lang="ts">
import { profile } from '~/data/profile'

const open = ref(false)
const links = [
  { href: '#projects', label: 'Projects' },
  { href: '#work', label: 'Experience' },
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About' },
]

// Highlight the section being read
const current = ref('')
let watcher: IntersectionObserver | undefined
onMounted(() => {
  watcher = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) current.value = `#${e.target.id}`
      else if (current.value === `#${e.target.id}`) current.value = ''
    }
  }, { rootMargin: '-45% 0px -54% 0px' })
  for (const l of links) {
    const el = document.querySelector(l.href)
    if (el) watcher.observe(el)
  }
})
onBeforeUnmount(() => watcher?.disconnect())
</script>

<template>
  <header class="header" @keydown.esc="open = false">
    <div class="wrap bar">
      <a href="#top" class="brand" @click="open = false">
        {{ profile.name }}
      </a>

      <button type="button" class="btn menu-btn" :aria-expanded="open" aria-controls="site-nav" @click="open = !open">
        {{ open ? 'Close' : 'Menu' }}
      </button>

      <nav id="site-nav" class="nav" :class="{ open }" aria-label="Main">
        <a
          v-for="l in links"
          :key="l.href"
          :href="l.href"
          class="link"
          :aria-current="current === l.href ? 'location' : undefined"
          @click="open = false"
        >{{ l.label }}</a>
        <a class="btn btn-main talk" href="#contact" @click="open = false">Contact</a>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.header { position: sticky; top: 0; z-index: 50; background: rgb(255 255 255 / 0.9); backdrop-filter: blur(14px); }
.bar { display: flex; align-items: center; justify-content: space-between; min-height: 76px; }
.brand { display: flex; align-items: center; min-height: 44px; font-size: 1.12rem; font-weight: 600; letter-spacing: -0.025em; text-decoration: none; }
.nav { display: flex; align-items: center; gap: 6px; }
.link { padding: 10px 12px; color: var(--muted); font-size: 0.98rem; text-decoration: none; transition: color 0.2s; }
.link:hover, .link[aria-current] { color: var(--ink); }
.talk { min-height: 44px; margin-left: 12px; padding: 8px 20px; }
.menu-btn { display: none; min-height: 44px; padding: 8px 18px; }

@media (max-width: 860px) {
  .bar { min-height: 68px; }
  .menu-btn { display: inline-flex; }
  .nav { display: none; position: absolute; inset: 100% 0 auto; flex-direction: column; align-items: stretch; gap: 0; padding: 4px var(--gutter) 26px; background: #fff; box-shadow: 0 40px 50px rgb(17 32 58 / 0.14); }
  .nav.open { display: flex; }
  .link { padding: 13px 0; color: var(--ink); font-size: 1.2rem; }
  .talk { min-height: 50px; margin: 12px 0 0; }
}
</style>
