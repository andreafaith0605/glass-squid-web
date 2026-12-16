<script setup lang="ts">
const manager = ref<{ open: () => void }>()
useHead({ htmlAttrs: { lang: 'en' }, titleTemplate: '%s · Hayag' })
</script>

<template>
  <a class="skip" href="#content">Skip to content</a>
  <UiNavbar />
  <CookiePreferences ref="manager" />
  <NuxtRouteAnnouncer />
  <main id="content" tabindex="-1">
    <NuxtLayout><NuxtPage /></NuxtLayout>
  </main>
  <UiFooter @manage="manager?.open()" />
</template>
