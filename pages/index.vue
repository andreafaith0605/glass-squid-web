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
        <p>Hayag is designed to help students follow their organization’s spending from the budget to the receipt behind each expense.</p>
        <div class="actions">
          <a class="primary" href="#how-it-works">How Hayag works <span aria-hidden="true">↓</span></a>
          <a href="#compliance">View compliance</a>
        </div>
      </section>
      <DashboardPreview />
    </div>

    <section id="how-it-works" class="process" tabindex="-1">
      <h2>How Hayag works</h2>
      <ol>
        <li>
          <h3>Record an expense</h3>
          An officer enters the amount, date, category, description and payee. Every expense needs a receipt.
        </li>
        <li>
          <h3>Verify the entry</h3>
          A different officer checks the receipt and verifies or rejects the entry. Only verified transactions count toward the fund balance.
        </li>
        <li>
          <h3>Review the spending</h3>
          Members compare spending with the budget, open receipts and check the history of changes.
        </li>
      </ol>
    </section>

    <section id="features" class="roles" tabindex="-1">
      <div>
        <h2>Who can do what?</h2>
        <p>A student can be an officer in one organization and a member in another.</p>
      </div>
      <dl>
        <dt>Members</dt>
        <dd>View the organization’s records and receipts, and check their own fines.</dd>
        <dt>Officers</dt>
        <dd>Set budgets, record income and expenses, review other officers’ entries and export reports.</dd>
        <dt>Administrators</dt>
        <dd>Create organizations, manage memberships and assign roles. Administrators do not enter financial records.</dd>
      </dl>
    </section>

    <section id="compliance" class="directory" tabindex="-1">
      <h2>Privacy and compliance</h2>
      <p>Hayag is an academic project for recording transactions. It does not process payments.</p>
      <NuxtLink v-for="item in policies" :key="item.path" :to="item.path">
        <strong>{{ item.name }}</strong>{{ item.detail }}<span aria-hidden="true">→</span>
      </NuxtLink>
    </section>
  </div>
</template>
