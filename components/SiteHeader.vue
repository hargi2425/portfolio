<script setup lang="ts">
import { profile } from '~/data/profile'

const open = ref(false)
const links = [
  { href: '#work', label: 'Work' },
  { href: '#ai', label: 'AI' },
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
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
        <img src="/favicon.svg" alt="" width="28" height="28">{{ profile.name }}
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
        <a class="btn resume" :href="profile.resumeFile" download><AppIcon name="download" class="down" />Resume</a>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.header { position: sticky; top: 0; z-index: 50; padding-inline: var(--gutter); background: rgb(10 13 18 / 0.86); backdrop-filter: blur(14px); border-bottom: 1px solid var(--line); }
.bar { display: flex; align-items: center; justify-content: space-between; min-height: 68px; }
.brand { display: flex; align-items: center; gap: 11px; min-height: 44px; color: var(--ink); font-weight: 650; font-size: 1.08rem; text-decoration: none; }
.nav { display: flex; align-items: center; gap: 2px; }
.link { padding: 9px 13px; border-radius: 8px; color: var(--muted); font-size: 0.98rem; text-decoration: none; transition: color 0.2s, background 0.2s; }
.link:hover, .link[aria-current] { color: var(--ink); }
.link[aria-current] { background: var(--panel-2); }
.resume { min-height: 42px; margin-left: 12px; padding: 6px 16px; }
.menu-btn { display: none; min-height: 44px; padding: 6px 16px; }

@media (max-width: 860px) {
  .menu-btn { display: inline-flex; }
  .nav {
    display: none; position: absolute; inset: 100% 0 auto; flex-direction: column; align-items: stretch;
    padding: 10px var(--gutter) 24px; background: var(--bg); border-bottom: 1px solid var(--line-strong); box-shadow: 0 30px 40px rgb(0 0 0 / 0.5);
  }
  .nav.open { display: flex; }
  .link { padding: 12px; font-size: 1.1rem; }
  .resume { min-height: 48px; margin: 12px 0 0; }
}
</style>
