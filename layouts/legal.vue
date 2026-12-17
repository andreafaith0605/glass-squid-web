<script setup lang="ts">
import { policies } from '~/composables/usePolicies'

const config = useRuntimeConfig()
const route = useRoute()
const current = computed(() => policies.find(item => item.path === route.path.replace(/\/$/, '')))
useHead(() => ({ title: current.value?.name }))
</script>

<template>
  <article class="wrap policy">
    <NuxtLink to="/#compliance">← All compliance pages</NuxtLink>
    <h1>{{ current?.name }}</h1>
    <div class="meta">Effective {{ config.public.effectiveDate }} · <a :href="config.public.appUrl">Hayag website</a></div>
    <slot />
  </article>
</template>
