<script setup lang="ts">
import { policies } from '~/composables/usePolicies'

useHead({ title: 'Student organization finances' })
</script>

<template>
  <div>
    <div class="home">
      <section>
        <div class="eyebrow">Student organization finances</div>
        <h1>Where do your <span>student funds</span> go?</h1>
        <p>Hayag is designed to help members trace spending from an organization’s budget to individual expenses and receipts.</p>
        <a class="primary" href="#compliance">View compliance <span aria-hidden="true">↓</span></a>
      </section>
      <section class="process">
        <h2>How expense review works</h2>
        <ol>
          <li><strong>Record the expense</strong>An officer enters the amount, category and supporting receipt.</li>
          <li><strong>Check the details</strong>A different officer reviews the entry against the receipt.</li>
          <li><strong>Share the record</strong>Members can review verified expenses alongside the organization’s budget.</li>
        </ol>
      </section>
    </div>
    <section id="compliance" class="directory" tabindex="-1">
      <h2>Compliance</h2>
      <NuxtLink v-for="item in policies" :key="item.path" :to="item.path">
        <strong>{{ item.name }}</strong>{{ item.detail }}<span aria-hidden="true">→</span>
      </NuxtLink>
    </section>
  </div>
</template>
