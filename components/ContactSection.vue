<script setup lang="ts">
import { profile } from '~/data/profile'

const links = computed(() =>
  [
    { label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { label: 'LinkedIn', value: profile.linkedin.replace(/^https?:\/\/(www\.)?/, ''), href: profile.linkedin },
    profile.github ? { label: 'GitHub', value: profile.github.replace(/^https?:\/\//, ''), href: profile.github } : null,
  ].filter(Boolean) as { label: string, value: string, href: string }[],
)
</script>

<template>
  <section id="contact" class="section">
    <div class="container">
      <div class="card box">
        <div>
          <span class="eyebrow">Contact</span>
          <h2 class="section-title">Let’s work together</h2>
          <p class="lead">
            I’m looking for remote Frontend, Vue.js, React or Full Stack roles at product companies, SaaS teams and growing startups.
            {{ profile.location }} · {{ profile.availability }}.
          </p>
          <div class="actions">
            <a class="btn btn-primary" :href="`mailto:${profile.email}`">Email me</a>
            <a class="btn btn-ghost" :href="profile.resumeFile" download>Download Resume</a>
          </div>
        </div>

        <ul class="links">
          <li v-for="l in links" :key="l.label">
            <span class="label">{{ l.label }}</span>
            <a :href="l.href" :target="l.href.startsWith('http') ? '_blank' : undefined" rel="noopener">{{ l.value }}</a>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.box {
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  gap: 32px;
  align-items: center;
  padding: 40px;
  background: linear-gradient(135deg, var(--accent-soft), var(--surface) 70%);
}
.lead { color: var(--muted); margin: 12px 0 24px; max-width: 560px; }
.actions { display: flex; flex-wrap: wrap; gap: 12px; }
.links { list-style: none; margin: 0; padding: 0; display: grid; gap: 14px; }
.links li { display: flex; flex-direction: column; }
.label { font-size: 0.8rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.06em; color: var(--muted); }
.links a { font-weight: 500; word-break: break-word; }

@media (max-width: 760px) {
  .box { grid-template-columns: 1fr; padding: 28px; }
}
</style>
