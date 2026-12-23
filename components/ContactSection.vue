<script setup lang="ts">
import { profile } from '~/data/profile'

const copied = ref(false)
const failed = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined

async function copyEmail() {
  clearTimeout(timer)
  try {
    await navigator.clipboard.writeText(profile.email)
    copied.value = true
    timer = setTimeout(() => { copied.value = false }, 2500)
  }
  catch { failed.value = true }
}
onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <section id="contact" class="band contact">
    <div class="wrap">
      <h2>Looking for a full stack developer?</h2>
      <p class="lead">I’m open to remote roles in India with product companies, SaaS teams and startups. Email is the quickest way to reach me.</p>

      <p class="mail">
        <a :href="`mailto:${profile.email}`">{{ profile.email }}</a>
        <button type="button" class="btn" @click="copyEmail"><AppIcon :name="copied ? 'check' : 'copy'" />{{ copied ? 'Copied' : 'Copy' }}</button>
      </p>
      <p class="sr-only" role="status">{{ copied ? 'Email address copied' : failed ? 'Copy didn’t work. Select the address instead.' : '' }}</p>

      <div class="actions">
        <a class="btn btn-main" :href="`mailto:${profile.email}`"><AppIcon name="mail" />Email me</a>
        <a class="btn" :href="profile.linkedin" target="_blank" rel="noopener">LinkedIn<AppIcon name="external" /></a>
        <a class="btn" :href="profile.github" target="_blank" rel="noopener">GitHub<AppIcon name="external" /></a>
        <a class="btn" :href="profile.resumeFile" download><AppIcon name="download" class="down" />Resume</a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact { background: radial-gradient(70% 110% at 20% 100%, #17405e 0%, rgb(15 37 55 / 0.5) 50%, transparent 100%); border-top: 1px solid var(--line); }
.mail { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 22px; margin: 34px 0 30px; }
.mail a { color: var(--ink); font-size: clamp(1.4rem, 4.2vw, 2.9rem); font-weight: 600; letter-spacing: -0.03em; line-height: 1.2; text-decoration-color: var(--accent); text-decoration-thickness: 2px; text-underline-offset: 0.2em; overflow-wrap: anywhere; }
.mail a:hover { color: var(--accent); }
.mail .btn { min-height: 44px; padding: 6px 16px; }
.actions { display: flex; flex-wrap: wrap; gap: 12px; }
</style>
