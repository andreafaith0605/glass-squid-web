<script setup lang="ts">
import { useRuntimeConfig } from '#app'
import { UiIcon as Icon } from '#components'

definePageMeta({ layout: 'legal' })

const config = useRuntimeConfig()

const lastUpdated = 'December 4, 2026'
const effectiveDate = config.public.effectiveDate
const contactEmail = config.public.contactEmail
const appUrl = config.public.appUrl

// Data from specs and code
const browserStorageKeys = [
  { key: 'gs_cookie_consent', purpose: 'Stores user cookie preferences (necessary, analytics, marketing, functional)', retention: '1 year or until user changes preferences', category: 'necessary' },
  { key: 'gs_color_mode', purpose: 'Stores user theme preference (light/dark/system)', retention: 'Persistent until changed', category: 'functional' },
  { key: 'supabase.auth.token', purpose: 'Supabase authentication tokens (access/refresh tokens)', retention: 'Session + refresh token lifetime', category: 'necessary' },
]

const serverRecordedData = [
  { data: 'Account information', details: 'Email, display name, admin status, timestamps', legalBasis: 'Contract performance (Art. 6(1)(b) GDPR / Sec. 12 DPA)' },
  { data: 'Organization membership', details: 'Organization ID, user ID, role (officer/member), active status', legalBasis: 'Contract performance' },
  { data: 'Financial transactions', details: 'Amount, category, description, receipt reference, status (pending/verified/rejected/voided), actor', legalBasis: 'Legal obligation (financial records) & Contract performance' },
  { data: 'Budget categories & allocations', details: 'Category names, types (income/expense), allocated amounts', legalBasis: 'Contract performance' },
  { data: 'Fines & payments', details: 'Fine type, amount, status (unpaid/pending/paid/waived), adjustment history', legalBasis: 'Contract performance & Legal obligation' },
  { data: 'Audit log', details: 'Every financial/membership action with actor, timestamp, old/new values', legalBasis: 'Legal obligation (accountability) & Legitimate interest' },
  { data: 'Receipt files', details: 'JPG/PNG/PDF up to 5MB, stored in private Supabase bucket', legalBasis: 'Contract performance (evidence for transactions)' },
]

const thirdParties = [
  { name: 'Supabase (Database, Auth, Storage)', purpose: 'PostgreSQL database, Google OAuth authentication, private file storage for receipts', location: 'Singapore (sin1) region', dpa: 'Yes - Supabase DPA executed' },
  { name: 'Google (OAuth Provider)', purpose: 'User authentication via Google Sign-In (school email)', location: 'Global', dpa: 'Google Workspace for Education / Standard contractual clauses' },
  { name: 'Google Fonts', purpose: 'Delivers the Inter and JetBrains Mono web fonts; Google may receive your IP address and browser request details when the fonts load', location: 'Global', dpa: 'Google Fonts terms and privacy policy apply' },
  { name: 'Vercel (Hosting)', purpose: 'Serverless hosting and edge functions', location: 'Deployment region', dpa: 'Vercel DPA executed' },
]
</script>

<template>
  <div class="legal-page privacy-page">
    <header class="legal-header">
      <div class="container">
        <h1>Privacy Policy</h1>
        <p class="legal-meta">Last updated: {{ lastUpdated }} &bull; Effective: {{ effectiveDate }}</p>
      </div>
    </header>

    <section class="legal-section">
      <div class="container">
        <h2>1. Overview</h2>
        <p>
          Glass Squid ("we", "our", "us") is a transparent expense tracking and budget reporting application 
          for student organizations, operated by Hayag. This Privacy Policy explains what data we collect, 
          how we use it, and your rights under the Data Privacy Act of 2012 (Republic Act No. 10173) and 
          the GDPR where applicable.
        </p>
        <p>
          We are committed to privacy by design. We collect only what is necessary to operate the service, 
          we never sell your data, and we give you control over your information.
        </p>
      </div>
    </section>

    <section class="legal-section">
      <div class="container">
        <h2>2. Data Controller</h2>
        <dl class="legal-dl">
          <dt>Organization:</dt><dd>Hayag</dd>
          <dt>Product:</dt><dd>Glass Squid</dd>
          <dt>Contact:</dt><dd><a :href="`mailto:${contactEmail}`">{{ contactEmail }}</a></dd>
          <dt>Address:</dt><dd>Philippines</dd>
        </dl>
      </div>
    </section>

    <section class="legal-section">
      <div class="container">
        <h2>3. What Data We Collect</h2>
        
        <h3>3.1 Account Data</h3>
        <p>When you sign in with Google (school email), we receive:</p>
        <ul>
          <li>Email address (verified by Google)</li>
          <li>Display name</li>
          <li>Google user ID (for linking)</li>
        </ul>

        <h3>3.2 Organization & Membership Data</h3>
        <ul>
          <li>Organization name and description</li>
          <li>Your role (Admin, Officer, Member)</li>
          <li>Membership status (active/inactive)</li>
        </ul>

        <h3>3.3 Financial Data</h3>
        <p>All financial data belongs to your organization, not to you personally:</p>
        <ul>
          <li>Budget categories and allocations (expense categories have amounts; income categories do not)</li>
          <li>Transactions: date, amount (in centavos), category, description, payee/source, status</li>
          <li>Fines: type, amount, status, adjustment history</li>
          <li>Receipts: JPG, PNG, or PDF files up to 5 MB</li>
        </ul>

        <h3>3.4 Technical Data</h3>
        <ul>
          <li>Authentication tokens (Supabase/Google)</li>
          <li>Cookie preferences</li>
          <li>Theme preference</li>
        </ul>
      </div>
    </section>

    <section class="legal-section">
      <div class="container">
        <h2>4. Browser Storage</h2>
        <p>We store the following in your browser (localStorage):</p>
        <table class="legal-table">
          <thead>
            <tr><th>Key</th><th>Purpose</th><th>Retention</th><th>Category</th></tr>
          </thead>
          <tbody>
            <tr v-for="item in browserStorageKeys" :key="item.key">
              <td><code>{{ item.key }}</code></td>
              <td>{{ item.purpose }}</td>
              <td>{{ item.retention }}</td>
              <td><span class="badge" :class="item.category">{{ item.category }}</span></td>
            </tr>
          </tbody>
        </table>
        <p class="legal-note">
          <strong>No tracking cookies.</strong> We do not use Google Analytics, Facebook Pixel, or any 
          third-party tracking by default. Analytics and marketing cookies are opt-in only.
        </p>
      </div>
    </section>

    <section class="legal-section">
      <div class="container">
        <h2>5. Server-Side Data Processing</h2>
        <p>The following data is recorded on our servers (Supabase PostgreSQL in Singapore):</p>
        <table class="legal-table">
          <thead>
            <tr><th>Data</th><th>Details</th><th>Legal Basis</th></tr>
          </thead>
          <tbody>
            <tr v-for="item in serverRecordedData" :key="item.data">
              <td><strong>{{ item.data }}</strong></td>
              <td>{{ item.details }}</td>
              <td>{{ item.legalBasis }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="legal-section">
      <div class="container">
        <h2>6. Third-Party Processors</h2>
        <p>We use the following subprocessors. All have Data Processing Agreements in place:</p>
        <table class="legal-table">
          <thead>
            <tr><th>Processor</th><th>Purpose</th><th>Location</th><th>DPA</th></tr>
          </thead>
          <tbody>
            <tr v-for="party in thirdParties" :key="party.name">
              <td>{{ party.name }}</td>
              <td>{{ party.purpose }}</td>
              <td>{{ party.location }}</td>
              <td>{{ party.dpa }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="legal-section">
      <div class="container">
        <h2>7. Your Rights (DPA & GDPR)</h2>
        <p>You have the right to:</p>
        <ul>
          <li><strong>Access:</strong> Request a copy of your personal data</li>
          <li><strong>Rectification:</strong> Correct inaccurate data</li>
          <li><strong>Erasure:</strong> Request deletion (see <nuxt-link to="/legal/data-deletion">Data Deletion page</nuxt-link>)</li>
          <li><strong>Restriction:</strong> Limit processing</li>
          <li><strong>Portability:</strong> Receive your data in a structured format</li>
          <li><strong>Object:</strong> Object to processing based on legitimate interest</li>
          <li><strong>Withdraw Consent:</strong> For cookie categories (analytics, marketing, functional)</li>
          <li><strong>Lodge a Complaint:</strong> With the National Privacy Commission (NPC) Philippines</li>
        </ul>
        <p>To exercise these rights, email <a :href="`mailto:${contactEmail}`">{{ contactEmail }}</a>.</p>
      </div>
    </section>

    <section class="legal-section">
      <div class="container">
        <h2>8. Data Retention</h2>
        <ul>
          <li><strong>Account data:</strong> Retained while account is active; archived on deletion request</li>
          <li><strong>Financial records:</strong> Retained per organization policy (minimum 5 years for audit)</li>
          <li><strong>Audit logs:</strong> Retained permanently (append-only, tamper-resistant)</li>
          <li><strong>Receipts:</strong> Retained while related transaction exists</li>
          <li><strong>Cookie preferences:</strong> 1 year from last update</li>
          <li><strong>Auth tokens:</strong> Per Supabase/Google token lifetime</li>
        </ul>
      </div>
    </section>

    <section class="legal-section">
      <div class="container">
        <h2>9. Security</h2>
        <ul>
          <li>All data encrypted in transit (TLS 1.2+) and at rest (AES-256)</li>
          <li>Supabase Row Level Security + application-level authorization</li>
          <li>Service role key never exposed to browser</li>
          <li>Receipts in private bucket with signed, short-lived URLs</li>
          <li>Organization isolation enforced on every query</li>
        </ul>
      </div>
    </section>

    <section class="legal-section">
      <div class="container">
        <h2>10. International Transfers</h2>
        <p>
          Data is processed in Singapore (Supabase sin1 region, Vercel sin1 region). 
          Transfers to Google (OAuth) use Standard Contractual Clauses. 
          No data is transferred to countries without adequacy decisions without appropriate safeguards.
        </p>
      </div>
    </section>

    <section class="legal-section">
      <div class="container">
        <h2>11. Children's Privacy</h2>
        <p>
          Glass Squid is for student organizations. Users must be enrolled in an educational institution. 
          We do not knowingly collect data from children under 13. If you believe we have collected 
          such data, contact us immediately.
        </p>
      </div>
    </section>

    <section class="legal-section">
      <div class="container">
        <h2>12. Changes to This Policy</h2>
        <p>
          We may update this policy. Material changes will be notified via email and in-app banner 
          at least 30 days before taking effect. The "Last updated" date above reflects the latest revision.
        </p>
      </div>
    </section>

    <section class="legal-section">
      <div class="container">
        <h2>13. Contact</h2>
        <p>
          Questions about this policy or your data? Contact our Data Protection Officer:<br />
          <a :href="`mailto:${contactEmail}`">{{ contactEmail }}</a>
        </p>
        <p class="legal-note">
          This policy is based on the actual code and specifications of Glass Squid. 
          It reflects the current implementation as of {{ effectiveDate }}.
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

.legal-section h3 {
  font-size: var(--text-xl);
  margin: var(--space-6) 0 var(--space-3);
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

.legal-dl {
  display: grid;
  grid-template-columns: max-content 1fr;
  gap: var(--space-2) var(--space-4);
  font-size: var(--text-base);
}

.legal-dl dt {
  font-weight: var(--font-medium);
  color: var(--color-text-secondary);
}

.legal-dl dd {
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

.legal-table code {
  background: var(--color-neutral-100);
  padding: var(--space-1) var(--space-2);
  border-radius: var(--radius-sm);
  font-size: var(--text-xs);
}

.badge {
  display: inline-block;
  padding: var(--space-1) var(--space-2);
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  border-radius: var(--radius-full);
  text-transform: capitalize;
}

.badge.necessary {
  background: var(--color-success-light);
  color: var(--color-success);
}

.badge.analytics {
  background: var(--color-info-light);
  color: var(--color-info);
}

.badge.marketing {
  background: var(--color-warning-light);
  color: var(--color-warning);
}

.badge.functional {
  background: var(--color-primary-light);
  color: var(--color-primary-700);
}

.legal-note {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  padding: var(--space-3);
  background: var(--color-bg-secondary);
  border-radius: var(--radius-md);
  border-left: 3px solid var(--color-primary-500);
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

  .legal-dl {
    grid-template-columns: 1fr;
    gap: var(--space-1);
  }
}
</style>
