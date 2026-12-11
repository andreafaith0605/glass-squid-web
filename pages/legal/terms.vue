<script setup lang="ts">
import { useRuntimeConfig } from '#app'

definePageMeta({ layout: 'legal' })

const config = useRuntimeConfig()

const lastUpdated = 'December 4, 2026'
const effectiveDate = config.public.effectiveDate
const contactEmail = config.public.contactEmail
const appUrl = config.public.appUrl
</script>

<template>
  <div class="legal-page terms-page">
    <header class="legal-header">
      <div class="container">
        <h1>Terms of Service</h1>
        <p class="legal-meta">Last updated: {{ lastUpdated }} &bull; Effective: {{ effectiveDate }}</p>
      </div>
    </header>

    <section class="legal-section">
      <div class="container">
        <h2>1. Agreement to Terms</h2>
        <p>
          By accessing or using Glass Squid ("the Service"), you agree to be bound by these Terms of Service 
          ("Terms"). If you do not agree, do not use the Service.
        </p>
        <p>
          These Terms constitute a legally binding agreement between you ("User", "you") and Hayag 
          ("Company", "we", "our"), the operator of Glass Squid.
        </p>
      </div>
    </section>

    <section class="legal-section">
      <div class="container">
        <h2>2. Description of Service</h2>
        <p>
          Glass Squid is a web application for transparent expense tracking and budget reporting for student 
          organizations. It allows officers to record income and expenses, attach receipts, verify transactions, 
          manage budgets, issue and track fines, and generate reports. Members can view dashboards, transactions, 
          receipts, and history.
        </p>
        <p class="legal-note">
          <strong>Important:</strong> Glass Squid <strong>does not</strong> hold, transfer, or process real money. 
          It is a record-keeping tool only. It does not replace official accounting, school approval, or audit processes. 
          It is an academic project, not an official school application.
        </p>
      </div>
    </section>

    <section class="legal-section">
      <div class="container">
        <h2>3. Eligibility</h2>
        <ul>
          <li>You must be a member of a student organization using Glass Squid</li>
          <li>You must sign in with a valid school email address via Google OAuth</li>
          <li>You must be authorized by your organization's admin to access their data</li>
          <li>You must be at least 13 years old (or age of digital consent in your jurisdiction)</li>
        </ul>
      </div>
    </section>

    <section class="legal-section">
      <div class="container">
        <h2>4. User Roles & Responsibilities</h2>
        <table class="legal-table">
          <thead>
            <tr><th>Role</th><th>Permissions</th><th>Responsibilities</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Admin</strong></td>
              <td>Create/manage organizations, add/remove members, assign roles</td>
              <td>Cannot enter financial data unless also assigned Officer/Member role</td>
            </tr>
            <tr>
              <td><strong>Officer</strong></td>
              <td>Set budgets, record transactions, verify/reject/void transactions, manage fines, export CSV</td>
              <td>Cannot verify own transactions; must attach receipts for expenses; accurate recording</td>
            </tr>
            <tr>
              <td><strong>Member</strong></td>
              <td>View dashboard, transactions, receipts, history, own fines</td>
              <td>Read-only access; report discrepancies to officers</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="legal-section">
      <div class="container">
        <h2>5. Financial Data Rules</h2>
        <ul>
          <li>All amounts in Philippine Pesos (PHP), stored as whole centavos</li>
          <li>Every expense <strong>must</strong> have a receipt (JPG, PNG, PDF ≤ 5 MB)</li>
          <li>Transactions start as <strong>pending</strong>; a <strong>different officer</strong> must verify or reject</li>
          <li>Rejected transactions require a reason; can be corrected and resubmitted</li>
          <li>Verified transactions <strong>cannot be edited</strong>; corrections via void + replacement</li>
          <li>Voided transactions remain visible and excluded from totals</li>
          <li>Fine payments require full amount; digital payments need reference number or proof</li>
          <li>Fine payments verified by a different officer before counting in fund balance</li>
        </ul>
      </div>
    </section>

    <section class="legal-section">
      <div class="container">
        <h2>6. Data & Privacy</h2>
        <ul>
          <li>Your data is governed by our <nuxt-link to="/legal/privacy">Privacy Policy</nuxt-link></li>
          <li>Organization data is isolated; members only see their organization's data</li>
          <li>Receipts stored in private Supabase bucket; accessed via short-lived signed URLs</li>
          <li>Audit log records all financial/membership actions (append-only, tamper-resistant)</li>
          <li>No tracking, advertising, or analytics cookies without consent</li>
          <li>Data never sold or shared for marketing</li>
        </ul>
      </div>
    </section>

    <section class="legal-section">
      <div class="container">
        <h2>7. Intellectual Property</h2>
        <ul>
          <li>Glass Squid interface, code, and design: © Hayag. All rights reserved.</li>
          <li>Your organization's data: You retain ownership; we host it on your behalf</li>
          <li>Feedback/suggestions: You grant us a perpetual, royalty-free license to use</li>
        </ul>
      </div>
    </section>

    <section class="legal-section">
      <div class="container">
        <h2>8. Acceptable Use</h2>
        <p>You agree NOT to:</p>
        <ul>
          <li>Use the Service for illegal activities or fraud</li>
          <li>Attempt to access other organizations' data</li>
          <li>Upload malicious files or receipts</li>
          <li>Share your authentication credentials</li>
          <li>Reverse engineer, decompile, or attempt to extract source code</li>
          <li>Interfere with Service availability or performance</li>
          <li>Use the Service for official government/school accounting without authorization</li>
        </ul>
      </div>
    </section>

    <section class="legal-section">
      <div class="container">
        <h2>9. Service Availability</h2>
        <ul>
          <li>We strive for high availability but do not guarantee 100% uptime</li>
          <li>Scheduled maintenance will be announced in advance when possible</li>
          <li>Service may be suspended for security, legal, or technical reasons</li>
          <li>Vercel Hobby plan limits: 10-second function timeout, bandwidth limits</li>
        </ul>
      </div>
    </section>

    <section class="legal-section">
      <div class="container">
        <h2>10. Disclaimers</h2>
        <div class="legal-disclaimer">
          <p><strong>THE SERVICE IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND.</strong></p>
          <p>We do not warrant that the Service will be uninterrupted, error-free, or free of vulnerabilities. 
          Financial records are for transparency only and do not constitute legal or financial advice. 
          Consult a qualified professional for official accounting, tax, or audit matters.</p>
        </div>
      </div>
    </section>

    <section class="legal-section">
      <div class="container">
        <h2>11. Limitation of Liability</h2>
        <p>
          To the maximum extent permitted by law, Hayag shall not be liable for any indirect, incidental, 
          special, consequential, or punitive damages, or any loss of data, revenue, or profits arising from 
          your use of the Service. Our total liability shall not exceed the amount you paid for the Service (₱0).
        </p>
      </div>
    </section>

    <section class="legal-section">
      <div class="container">
        <h2>12. Indemnification</h2>
        <p>
          You agree to indemnify and hold Hayag harmless from any claims, damages, or expenses (including 
          legal fees) arising from your use of the Service, violation of these Terms, or violation of any 
          third-party rights.
        </p>
      </div>
    </section>

    <section class="legal-section">
      <div class="container">
        <h2>13. Termination</h2>
        <ul>
          <li>You may stop using the Service at any time</li>
          <li>Admins may remove members; members may leave organizations</li>
          <li>We may suspend/terminate access for Terms violations</li>
          <li>On termination: your access ends, but organization data remains per retention policy</li>
        </ul>
      </div>
    </section>

    <section class="legal-section">
      <div class="container">
        <h2>14. Governing Law & Disputes</h2>
        <p>
          These Terms are governed by the laws of the Republic of the Philippines. 
          Disputes shall be resolved in the courts of the Philippines. 
          The Data Privacy Act of 2012 applies to personal data processing.
        </p>
      </div>
    </section>

    <section class="legal-section">
      <div class="container">
        <h2>15. Changes to Terms</h2>
        <p>
          We may modify these Terms. Material changes require 30 days' notice via email and in-app banner. 
          Continued use after changes constitutes acceptance. The "Last updated" date reflects the latest revision.
        </p>
      </div>
    </section>

    <section class="legal-section">
      <div class="container">
        <h2>16. Contact</h2>
        <p>
          Questions about these Terms?<br />
          <a :href="`mailto:${contactEmail}`">{{ contactEmail }}</a>
        </p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.legal-page {
  max-width: 900px;
  margin: 0 auto;
}

.legal-header {
  padding: var(--space-12) 0 var(--space-8);
  border-bottom: 1px solid var(--color-border);
  margin-bottom: var(--space-8);
}

.legal-header h1 {
  font-size: var(--text-4xl);
  margin-bottom: var(--space-2);
}

.legal-meta {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
}

.legal-section {
  padding: var(--space-8) 0;
  border-bottom: 1px solid var(--color-border);
}

.legal-section:last-child {
  border-bottom: none;
}

.legal-section h2 {
  font-size: var(--text-2xl);
  margin-bottom: var(--space-4);
  padding-bottom: var(--space-2);
  border-bottom: 2px solid var(--color-primary-500);
  display: inline-block;
}

.legal-section p {
  margin-bottom: var(--space-4);
}

.legal-section ul, .legal-section ol {
  margin-bottom: var(--space-4);
  padding-left: var(--space-6);
}

.legal-section li {
  margin-bottom: var(--space-2);
}

.legal-section strong {
  color: var(--color-text-primary);
}

.legal-table {
  width: 100%;
  border-collapse: collapse;
  margin: var(--space-4) 0;
  font-size: var(--text-sm);
}

.legal-table th,
.legal-table td {
  padding: var(--space-3);
  text-align: left;
  border-bottom: 1px solid var(--color-border);
  vertical-align: top;
}

.legal-table th {
  background: var(--color-bg-secondary);
  font-weight: var(--font-semibold);
}

.legal-note {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  padding: var(--space-3);
  background: var(--color-bg-secondary);
  border-radius: var(--radius-md);
  border-left: 3px solid var(--color-primary-500);
}

.legal-disclaimer {
  padding: var(--space-4);
  background: var(--color-error-light);
  border: 1px solid var(--color-error);
  border-radius: var(--radius-md);
  color: var(--color-error);
}

.legal-section a {
  font-weight: var(--font-medium);
}

@media (max-width: 640px) {
  .legal-header h1 {
    font-size: var(--text-3xl);
  }

  .legal-section h2 {
    font-size: var(--text-xl);
  }

  .legal-table {
    font-size: var(--text-xs);
  }

  .legal-table th,
  .legal-table td {
    padding: var(--space-2);
  }
}
</style>
