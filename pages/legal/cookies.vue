<script setup lang="ts">
import { useRuntimeConfig } from '#app'

definePageMeta({ layout: 'legal' })

const config = useRuntimeConfig()

const lastUpdated = 'December 4, 2026'
const effectiveDate = config.public.effectiveDate
const contactEmail = config.public.contactEmail

const cookieCategories = [
  {
    name: 'Necessary',
    required: true,
    description: 'Required for core functionality. Cannot be disabled.',
    cookies: [
      { name: 'gs_cookie_consent', purpose: 'Stores your cookie preferences', expiry: '1 year' },
      { name: 'supabase-auth-token', purpose: 'Authentication session (Supabase/Google OAuth)', expiry: 'Session + refresh token' },
    ],
  },
  {
    name: 'Functional',
    required: false,
    description: 'Enables enhanced features and personalization.',
    cookies: [
      { name: 'gs_color_mode', purpose: 'Remembers your theme preference (light/dark/system)', expiry: 'Persistent' },
    ],
  },
  {
    name: 'Analytics',
    required: false,
    description: 'Helps us understand usage to improve the service. Opt-in only.',
    cookies: [
      { name: '_ga', purpose: 'Google Analytics (if enabled)', expiry: '2 years' },
      { name: '_gid', purpose: 'Google Analytics session', expiry: '24 hours' },
    ],
  },
  {
    name: 'Marketing',
    required: false,
    description: 'Used for personalized ads and campaign measurement. Opt-in only.',
    cookies: [
      { name: '_fbp', purpose: 'Facebook Pixel (if enabled)', expiry: '3 months' },
      { name: '_gcl_au', purpose: 'Google Ads conversion tracking (if enabled)', expiry: '3 months' },
    ],
  },
]
</script>

<template>
  <div class="legal-page cookies-page">
    <header class="legal-header">
      <div class="container">
        <h1>Cookie Policy</h1>
        <p class="legal-meta">Last updated: {{ lastUpdated }} &bull; Effective: {{ effectiveDate }}</p>
      </div>
    </header>

    <section class="legal-section">
      <div class="container">
        <h2>1. What Are Cookies</h2>
        <p>
          Cookies are small text files stored on your device when you visit a website. They help the site 
          remember your preferences, authenticate you, and understand how you use the service.
        </p>
        <p>
          We use cookies to provide core functionality, remember your choices, and — only with your consent — 
          understand usage and deliver relevant content.
        </p>
      </div>
    </section>

    <section class="legal-section">
      <div class="container">
        <h2>2. Cookie Categories</h2>
        <p>
          You can manage your preferences at any time via the <strong>Cookie Preferences</strong> button 
          in the footer or the banner on your first visit.
        </p>
        
        <div class="cookie-category-cards">
          <article 
            v-for="category in cookieCategories" 
            :key="category.name" 
            class="cookie-card"
            :class="{ required: category.required }"
          >
            <header class="cookie-card-header">
              <h3>{{ category.name }} <span v-if="category.required" class="required-badge">Required</span></h3>
              <p class="cookie-card-desc">{{ category.description }}</p>
            </header>
            <table class="cookie-table">
              <thead>
                <tr><th>Cookie</th><th>Purpose</th><th>Expiry</th></tr>
              </thead>
              <tbody>
                <tr v-for="cookie in category.cookies" :key="cookie.name">
                  <td><code>{{ cookie.name }}</code></td>
                  <td>{{ cookie.purpose }}</td>
                  <td>{{ cookie.expiry }}</td>
                </tr>
              </tbody>
            </table>
          </article>
        </div>
      </div>
    </section>

    <section class="legal-section">
      <div class="container">
        <h2>3. How We Use Cookies</h2>
        <h3>Necessary (Always Active)</h3>
        <ul>
          <li><strong>Authentication:</strong> Supabase/Google OAuth tokens keep you signed in and authorize requests</li>
          <li><strong>Preferences:</strong> Your cookie consent choice is stored so we don't ask repeatedly</li>
          <li><strong>Security:</strong> CSRF protection, rate limiting</li>
        </ul>

        <h3>Functional (Optional)</h3>
        <ul>
          <li><strong>Theme:</strong> Remembers light/dark/system preference</li>
        </ul>

        <h3>Analytics (Optional, Opt-In)</h3>
        <ul>
          <li><strong>Usage insights:</strong> Page views, feature usage, error tracking to improve UX</li>
          <li><strong>No personal data:</strong> Analytics cookies don't identify you personally</li>
        </ul>

        <h3>Marketing (Optional, Opt-In)</h3>
        <ul>
          <li><strong>Campaign measurement:</strong> Track effectiveness of outreach</li>
          <li><strong>Personalization:</strong> Show relevant content based on interests</li>
        </ul>
      </div>
    </section>

    <section class="legal-section">
      <div class="container">
        <h2>4. Third-Party Cookies</h2>
        <p>
          We do not set third-party cookies by default. The following are only set <strong>if you consent</strong> 
          to Analytics or Marketing categories:
        </p>
        <table class="legal-table">
          <thead>
            <tr><th>Provider</th><th>Cookies</th><th>Purpose</th><th>Policy</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>Google Analytics</td>
              <td><code>_ga</code>, <code>_gid</code>, <code>_gat</code></td>
              <td>Usage analytics</td>
              <td><a href="https://policies.google.com/technologies/cookies" target="_blank" rel="noopener">Google Cookie Policy</a></td>
            </tr>
            <tr>
              <td>Facebook/Meta</td>
              <td><code>_fbp</code>, <code>_fbc</code></td>
              <td>Ad measurement</td>
              <td><a href="https://www.facebook.com/policies/cookies/" target="_blank" rel="noopener">Meta Cookie Policy</a></td>
            </tr>
            <tr>
              <td>Google Ads</td>
              <td><code>_gcl_au</code></td>
              <td>Conversion tracking</td>
              <td><a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener">Google Ads Policy</a></td>
            </tr>
          </tbody>
        </table>
        <p class="legal-note">
          We have no control over these third-party cookies. Review their policies for details.
        </p>
      </div>
    </section>

    <section class="legal-section">
      <div class="container">
        <h2>5. Managing Your Preferences</h2>
        <h3>Via Our Cookie Manager</h3>
        <p>
          Click the <strong>Cookie Preferences</strong> button in the footer (bottom right) or the banner 
          on first visit to change categories anytime.
        </p>

        <h3>Via Browser Settings</h3>
        <p>You can also control cookies in your browser:</p>
        <ul>
          <li><strong>Chrome:</strong> Settings → Privacy and security → Cookies and other site data</li>
          <li><strong>Firefox:</strong> Settings → Privacy & Security → Cookies and Site Data</li>
          <li><strong>Safari:</strong> Preferences → Privacy → Manage Website Data</li>
          <li><strong>Edge:</strong> Settings → Cookies and site permissions</li>
        </ul>
        <p class="legal-note">
          Blocking necessary cookies will break core functionality (sign-in, transactions, etc.).
        </p>
      </div>
    </section>

    <section class="legal-section">
      <div class="container">
        <h2>6. Consent Mechanism</h2>
        <ul>
          <li>On first visit, a banner appears with Accept All / Reject All / Manage options</li>
          <li>Consent is stored in <code>gs_cookie_consent</code> (localStorage)</li>
          <li>Consent includes: categories accepted, timestamp, version</li>
          <li>You can withdraw or change consent anytime via Cookie Preferences</li>
          <li>Consent expires after 1 year; banner reappears for renewal</li>
        </ul>
      </div>
    </section>

    <section class="legal-section">
      <div class="container">
        <h2>7. Local Storage & Session Storage</h2>
        <p>In addition to cookies, we use:</p>
        <table class="legal-table">
          <thead>
            <tr><th>Storage</th><th>Key</th><th>Purpose</th><th>Retention</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>localStorage</td>
              <td><code>gs_cookie_consent</code></td>
              <td>Your cookie category choices</td>
              <td>1 year</td>
            </tr>
            <tr>
              <td>localStorage</td>
              <td><code>gs_color_mode</code></td>
              <td>Theme preference (light/dark/system)</td>
              <td>Persistent</td>
            </tr>
            <tr>
              <td>localStorage</td>
              <td><code>supabase.auth.token</code></td>
              <td>Auth tokens (managed by Supabase client)</td>
              <td>Per token lifetime</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="legal-section">
      <div class="container">
        <h2>8. Do Not Track</h2>
        <p>
          We respect the <code>DNT: 1</code> header. If enabled, we automatically opt you out of Analytics 
          and Marketing categories (treating as "Reject All" for non-necessary cookies).
        </p>
      </div>
    </section>

    <section class="legal-section">
      <div class="container">
        <h2>9. Changes to This Policy</h2>
        <p>
          We may update this policy. Material changes require 30 days' notice. The "Last updated" date 
          reflects the latest revision. Check this page periodically.
        </p>
      </div>
    </section>

    <section class="legal-section">
      <div class="container">
        <h2>10. Contact</h2>
        <p>
          Questions about cookies?<br />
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

.legal-section h3 {
  font-size: var(--text-xl);
  margin: var(--space-6) 0 var(--space-3);
}

.legal-section p {
  margin-bottom: var(--space-4);
}

.legal-section ul {
  margin-bottom: var(--space-4);
  padding-left: var(--space-6);
}

.legal-section li {
  margin-bottom: var(--space-2);
}

.legal-section strong {
  color: var(--color-text-primary);
}

.legal-section code {
  background: var(--color-neutral-100);
  padding: var(--space-1) var(--space-2);
  border-radius: var(--radius-sm);
  font-size: var(--text-sm);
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

.legal-section a {
  font-weight: var(--font-medium);
}

/* Cookie Cards */
.cookie-category-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: var(--space-6);
  margin-top: var(--space-6);
}

.cookie-card {
  padding: var(--space-6);
  background: var(--color-bg-primary);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xl);
  transition: all var(--transition-normal);
}

.cookie-card.required {
  border-color: var(--color-primary-300);
  background: var(--color-primary-50);
}

.cookie-card.required .required-badge {
  background: var(--color-primary-600);
  color: white;
}

.cookie-card-header {
  margin-bottom: var(--space-4);
}

.cookie-card-header h3 {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  font-size: var(--text-lg);
  margin: 0 0 var(--space-2);
}

.required-badge {
  font-size: var(--text-xs);
  font-weight: var(--font-bold);
  padding: var(--space-1) var(--space-2);
  border-radius: var(--radius-full);
  background: var(--color-neutral-200);
  color: var(--color-text-secondary);
}

.cookie-card-desc {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  margin: 0;
}

.cookie-table {
  width: 100%;
  font-size: var(--text-sm);
}

.cookie-table th,
.cookie-table td {
  padding: var(--space-2);
  text-align: left;
  border-bottom: 1px solid var(--color-border);
}

.cookie-table th {
  font-weight: var(--font-semibold);
  font-size: var(--text-xs);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--color-text-secondary);
}

.cookie-table code {
  background: var(--color-neutral-100);
  padding: var(--space-1) var(--space-2);
  border-radius: var(--radius-sm);
  font-size: var(--text-xs);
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

  .cookie-category-cards {
    grid-template-columns: 1fr;
  }
}
</style>
