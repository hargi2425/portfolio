<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
const missing = computed(() => props.error.statusCode === 404)
useHead({ title: 'Page not found, Hargi Vara', meta: [{ name: 'robots', content: 'noindex' }] })
</script>

<template>
  <main class="band">
    <div class="wrap">
      <h1>{{ missing ? 'This page doesn’t exist' : 'Something went wrong' }}</h1>
      <p class="lead">{{ missing ? 'The link may be old or mistyped.' : 'Please try again in a moment.' }}</p>
      <a class="btn btn-main" href="/">Go to the portfolio</a>
    </div>
  </main>
</template>

<style scoped>
h1 { font-size: clamp(2.2rem, 6vw, 4rem); }
.btn { margin-top: 28px; }
</style>
