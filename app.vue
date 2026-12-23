<script setup lang="ts">
// This is a one-page site, so any other address is a real 404 instead of a copy of the homepage
if (useRequestURL().pathname !== '/') {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}
</script>

<template>
  <div>
    <a class="skip-link" href="#main">Skip to content</a>
    <SiteHeader />
    <main id="main">
      <HeroSection />
      <ProjectsSection />
      <AiSection />
      <AboutSection />
      <ExperienceSection />
      <SkillsSection />
      <ContactSection />
    </main>
    <SiteFooter />
  </div>
</template>

<style>
.skip-link { position: absolute; left: -9999px; top: 8px; z-index: 100; padding: 10px 16px; border-radius: 8px; background: var(--ink); color: var(--bg); }
.skip-link:focus { left: 8px; }
</style>
