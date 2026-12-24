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
  <section id="contact" class="wrap section"><div class="box">
    <h2>Tell me what you want to build</h2>
    <p class="lead">Send a few lines about your idea, or the role you’re hiring for. {{ profile.availability }}.</p>
    <p class="mail">
      <a :href="`mailto:${profile.email}`">{{ profile.email }}</a>
      <button type="button" class="btn" @click="copyEmail"><AppIcon :name="copied ? 'check' : 'copy'" />{{ copied ? 'Copied' : 'Copy' }}</button>
    </p>
    <p class="note" role="status">{{ failed ? 'Copy didn’t work. Select the address instead.' : '' }}<span v-if="copied" class="sr-only">Email address copied</span></p>
    <div class="buttons">
      <a class="btn btn-main" :href="`mailto:${profile.email}`"><AppIcon name="mail" />Email me</a>
      <a class="btn" :href="profile.linkedin" target="_blank" rel="noopener">LinkedIn<AppIcon name="external" /></a>
      <a class="btn" :href="profile.github" target="_blank" rel="noopener">GitHub<AppIcon name="external" /></a>
    </div>
  </div></section>
</template>

<style scoped>
.box { padding: clamp(36px, 7vw, 96px) clamp(22px, 6vw, 84px); border-radius: var(--round); background: var(--glow); }
h2 { max-width: 12em; font-size: clamp(2.3rem, 5vw, 4.1rem); letter-spacing: -0.05em; }
.lead { color: #434b58; }
.mail { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 20px; margin-top: clamp(32px, 4.4vw, 56px); }
.mail a { font-size: clamp(1.25rem, 2.7vw, 2rem); font-weight: 550; letter-spacing: -0.035em; text-decoration-thickness: 1px; text-underline-offset: 0.22em; overflow-wrap: anywhere; }
.btn:not(.btn-main) { background: #fff; }
.btn:not(.btn-main):hover { background: #f1f3f6; }
.mail .btn { min-height: 44px; padding: 6px 16px; }
.note { min-height: 28px; }
</style>
