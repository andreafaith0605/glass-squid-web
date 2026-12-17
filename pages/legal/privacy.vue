<script setup lang="ts">
definePageMeta({ layout: 'legal' })
</script>

<template>
  <div>
    <p>You can read these pages without signing in. They do not submit account details, transactions or receipts to the Hayag API.</p>
    <h2>Visiting the site</h2>
    <p>Vercel hosts the public website. Your browser sends the requested path, its network address and HTTP headers to the host. These pages load styles and images from the same site and include no advertising or analytics scripts.</p>
    <p>If you choose Remember, the browser saves one <NuxtLink to="/legal/cookies">cookie preference</NuxtLink>. It stays on your device.</p>
    <h2>What the financial system is designed to record</h2>
    <p>The project specifies Google sign-in through Supabase and a Supabase database. The planned records include:</p>
    <ul>
      <li>Account identifiers, email addresses, display names, organizations, membership roles and settings.</li>
      <li>Budgets, categories, fines, income and expenses, verification details, private payee or source names and reference numbers.</li>
      <li>Receipt files and their names, formats, sizes and storage paths. Audit entries identify the action, affected record, actor and time.</li>
    </ul>
    <p>These public pages do not start a Google or Supabase session. The web server has a separate organization endpoint that can forward requests and authorization details to the project API. For write requests, the API can temporarily keep an actor identifier, request method, path, duplicate-request key and response in memory to prevent repeated processing.</p>
    <h2>Email requests</h2>
    <p>If you send a <NuxtLink to="/legal/data-deletion">deletion request</NuxtLink>, your email provider and the recipient receive the message and sender address. Hayag does not submit the draft through this website.</p>
  </div>
</template>
