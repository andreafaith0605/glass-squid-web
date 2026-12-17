<script setup lang="ts">
import { useCookieConsent } from '~/composables/useCookieConsent'

const { visible, remembered, failed, load, saveConsent } = useCookieConsent()
const dialog = ref<HTMLDialogElement>()
const remember = ref(false)
onMounted(load)
function open() {
  remember.value = remembered.value
  dialog.value?.showModal()
}
defineExpose({ open })
</script>

<template>
  <aside v-if="visible" aria-label="Cookie notice">
    <div class="wrap bar">
      <p><strong>Cookie preferences</strong><br>Hayag uses no tracking cookies. Hide this notice on future visits? <NuxtLink to="/legal/cookies">Storage details</NuxtLink></p>
      <div class="actions">
        <button class="secondary" @click="saveConsent(false)">Don’t save</button>
        <button class="primary" @click="saveConsent(true)">Remember</button>
      </div>
    </div>
  </aside>
  <p v-if="failed" role="status" class="wrap">Your browser blocked the change. Check site storage permissions and try again.</p>
  <dialog ref="dialog" aria-labelledby="manager">
    <form method="dialog" @submit="saveConsent(remember)">
      <h2 id="manager">Manage cookies</h2>
      <p>There are no optional cookies. Choose whether to hide the notice on future visits.</p>
      <label><input v-model="remember" type="checkbox"> Remember on this browser</label>
      <p>Uncheck to remove the preference and show the notice on the next reload.</p>
      <div class="actions">
        <button type="button" class="secondary" @click="dialog?.close()">Cancel</button>
        <button class="primary">Save changes</button>
      </div>
    </form>
  </dialog>
</template>
