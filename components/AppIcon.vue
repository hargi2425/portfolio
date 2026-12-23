<script setup lang="ts">
import { icons, type IconName } from '~/utils/icons'

defineProps<{ name: IconName }>()
</script>

<template>
  <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path :d="icons[name]" /></svg>
</template>

<style>
.icon { flex: none; width: 1.2em; height: 1.2em; }
</style>
