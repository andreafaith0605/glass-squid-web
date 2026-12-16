<script setup lang="ts">
import { policies } from '~/composables/usePolicies'

defineEmits<{ manage: [] }>()
</script>

<template>
  <footer>
    <div class="wrap bar">
      <span>© {{ new Date().getFullYear() }} Hayag</span>
      <nav aria-label="Footer">
        <NuxtLink v-for="item in policies" :key="item.path" :to="item.path">{{ item.name }}</NuxtLink>
        <button class="link" @click="$emit('manage')">Manage cookies</button>
      </nav>
    </div>
  </footer>
</template>
