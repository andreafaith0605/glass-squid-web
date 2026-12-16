<script setup lang="ts">
import { preferenceKey } from '~/composables/useCookieConsent'

definePageMeta({ layout: 'legal' })
</script>

<template>
  <div>
    <p>Hayag sets no cookies on these public pages. It uses browser local storage to remember whether to hide the notice. Unlike a cookie, this preference is not sent automatically with web requests.</p>
    <h2>What is saved</h2>
    <p><code>{{ preferenceKey }}</code> is the only local storage key these pages use. Choosing <strong>Remember</strong> saves the value <code>essential-only:v2</code> without a name, timestamp or account identifier.</p>
    <p>Choosing <strong>Don’t save</strong> dismisses the notice until the page reloads. There are no analytics or advertising options.</p>
    <h2>Change your choice</h2>
    <p>Open <strong>Manage cookies</strong> in the footer. Uncheck <strong>Remember on this browser</strong> and save to remove the entry. Otherwise it stays until your browser clears it. Other devices and browsers have their own settings.</p>
  </div>
</template>
