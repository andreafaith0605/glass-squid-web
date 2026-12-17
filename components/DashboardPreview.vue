<script setup lang="ts">
// Static extract of FinanceWorkspace's member overview and shared/seed.ts
// at 34b24e0. Keep the demo store and account data off the public site.
const labels = ['Fund balance', 'Verified income', 'Verified expenses', 'Pending verification']
const entries = [
  ['Outreach transport', 'Outreach', 'Pending', '−'],
  ['Workshop materials', 'Supplies', 'Verified', '−'],
  ['Fine payment', 'Fines', 'Verified', '+'],
] as const
</script>

<template>
  <figure>
    <figcaption>Member dashboard preview · Prototype examples with amounts hidden</figcaption>
    <div class="screen">
      <strong class="title">Overview</strong>
      <div class="figures">
        <div v-for="label in labels" :key="label">
          {{ label }}<strong aria-hidden="true">₱ ••••</strong>
        </div>
      </div>
      <strong>Recent transactions</strong>
      <table aria-label="Example transactions">
        <thead>
          <tr><th>Transaction</th><th>Category</th><th>Status</th><th>Amount</th></tr>
        </thead>
        <tbody>
          <tr v-for="[name, category, status, sign] in entries" :key="name">
            <th scope="row">{{ name }}</th>
            <td>{{ category }}</td>
            <td :class="{ pending: status === 'Pending' }">{{ status }}</td>
            <td><span aria-hidden="true">{{ sign }}₱ ••••</span></td>
          </tr>
        </tbody>
      </table>
    </div>
  </figure>
</template>

<style scoped>
figure {
  container-type: inline-size;
  min-width: 0;
  margin: 0;
  display: flex;
  flex-direction: column-reverse;
  gap: var(--space-3);
}
figcaption { font-size: var(--text-xs); text-align: center; }
.screen {
  background: var(--color-neutral-50);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-lg);
  padding: var(--space-5);
  font-size: var(--text-sm);
}
.title { font-size: var(--text-xl); letter-spacing: -.03em; }
.figures {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  background: var(--dashboard-teal);
  color: var(--color-primary-50);
  border-radius: var(--radius-lg);
  font-size: var(--text-xs);
  margin: var(--space-3) 0 var(--space-5);
  padding-block: var(--space-4);
}
.figures div { padding-inline: var(--space-3); white-space: nowrap; }
.figures div + div { border-left: 1px solid #ffffff50; }
.figures strong { display: block; font-size: var(--text-lg); color: white; }
table {
  width: 100%;
  background: white;
  text-align: left;
  font-size: var(--text-xs);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  border-spacing: 0;
  margin-top: var(--space-2);
}
th, td { padding: var(--space-2) var(--space-3); font-weight: 500; }
tbody :is(td, th) { border-top: 1px solid var(--color-border); }
tbody th { color: var(--color-text-primary); font-weight: 600; }
td:nth-child(3) { color: var(--color-primary-700); font-weight: 600; }
td.pending { color: var(--color-secondary-800); }
tr > :last-child { text-align: right; white-space: nowrap; }
@container (max-width: 540px) {
  .screen { padding: var(--space-3); }
  .figures { grid-template-columns: repeat(2, 1fr); row-gap: var(--space-3); }
  .figures div:nth-child(odd) { border: none; }
  tr > :nth-child(2) { display: none; }
}
@container (max-width: 380px) {
  tr > :last-child { display: none; }
  .figures div { padding-inline: var(--space-2); white-space: normal; overflow-wrap: anywhere; }
  .figures { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
</style>
