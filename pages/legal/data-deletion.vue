<script setup lang="ts">
import { deletionDraft } from '~/composables/deletionDraft'

definePageMeta({ layout: 'legal' })
const recipient = useRuntimeConfig().public.contactEmail.trim()
const draft = deletionDraft(recipient)
</script>

<template>
  <div>
    <h2>Clear your browser preference</h2>
    <p>Open <strong>Manage cookies</strong> in the footer, uncheck <strong>Remember on this browser</strong> and save. This removes the <NuxtLink to="/legal/cookies">local preference</NuxtLink> on this browser only.</p>
    <h2>Request deletion of project data</h2>
    <p>Send a request from the email address associated with your account. Identify the organization and the records you want reviewed. Leave out passwords, receipt images and other members’ information.</p>
    <p v-if="recipient">Address your request to {{ recipient }}.</p>
    <p v-else>There is no published deletion address on this page. Confirm the recipient with the Hayag team before sending the draft.</p>
    <a class="primary" :href="draft">Open email draft</a>
    <p>Review and send the message in your email app. Opening the draft does not send a request or delete any records.</p>
  </div>
</template>
