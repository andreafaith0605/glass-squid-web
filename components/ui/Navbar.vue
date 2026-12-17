<script setup lang="ts">
import { policies } from '~/composables/usePolicies'

const route = useRoute()
const open = ref(false)
const toggle = ref<HTMLButtonElement>()
function close() {
  open.value = false
  toggle.value?.focus()
}
function onBlur(event: FocusEvent) {
  if (event.relatedTarget && !(event.currentTarget as HTMLElement).contains(event.relatedTarget as Node))
    open.value = false
}
</script>

<template>
  <header @keydown.esc="close" @focusout="onBlur">
    <div class="wrap bar">
      <NuxtLink to="/" aria-label="Hayag home" @click="open = false">
        <img src="/hayag.svg" alt="Hayag" width="109" height="37">
      </NuxtLink>
      <button ref="toggle" class="menu" aria-controls="primary" :aria-expanded="open" aria-label="Menu" @click="open = !open">
        <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
          <path :d="open ? 'M4 4L20 20M4 20L20 4' : 'M2 5H22M2 12H22M2 19H22'" stroke="currentColor" stroke-width="2" />
        </svg>
      </button>
      <nav id="primary" :class="{ open }" aria-label="Main">
        <NuxtLink to="/" @click="open = false">Home</NuxtLink>
        <template v-if="route.path === '/'">
          <a href="#how-it-works" @click="open = false">How it works</a>
          <a href="#features" @click="open = false">Roles</a>
          <a href="#compliance" @click="open = false">Compliance</a>
        </template>
        <NuxtLink v-for="item in policies" v-else :key="item.path" :to="item.path" @click="open = false">{{ item.name }}</NuxtLink>
      </nav>
    </div>
  </header>
</template>
