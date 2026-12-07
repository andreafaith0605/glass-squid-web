<script setup lang="ts">
import { UiIcon as Icon } from '#components'
import { useRuntimeConfig } from '#app'

const config = useRuntimeConfig()

const currentYear = new Date().getFullYear()

const footerLinks = {
  product: [
    { label: 'Features', to: '/features' },
    { label: 'Pricing', to: '/pricing' },
    { label: 'Documentation', to: '/docs' },
    { label: 'Changelog', to: '/changelog' },
  ],
  compliance: [
    { label: 'Privacy Policy', to: '/legal/privacy' },
    { label: 'Terms of Service', to: '/legal/terms' },
    { label: 'Cookie Policy', to: '/legal/cookies' },
    { label: 'Data Deletion', to: '/legal/data-deletion' },
  ],
  legal: [
    { label: 'DPA Compliance', to: '/legal/dpa' },
    { label: 'Security', to: '/security' },
    { label: 'Contact', to: '/contact' },
  ],
}

const socialLinks = [
  { name: 'GitHub', href: 'https://github.com/glass-squid', icon: 'link' },
  { name: 'Email', href: `mailto:${config.public.contactEmail}`, icon: 'mail' },
]
</script>

<template>
  <footer class="footer" role="contentinfo">
    <div class="footer-main container">
      <div class="footer-grid">
        <!-- Brand Section -->
        <div class="footer-brand">
          <nuxt-link to="/" class="footer-logo" aria-label="Glass Squid Home">
            <Icon name="squid" size="32" class="footer-icon" />
            <span class="footer-title">Glass Squid</span>
          </nuxt-link>
          <p class="footer-tagline">
            Transparent expense tracking and budget reporting for student organizations.
          </p>
          <div class="footer-social">
            <a
              v-for="social in socialLinks"
              :key="social.name"
              :href="social.href"
              class="footer-social-link"
              :aria-label="social.name"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon :name="social.icon" size="20" />
            </a>
          </div>
        </div>

        <!-- Product Links -->
        <nav class="footer-section" aria-label="Product">
          <h3 class="footer-heading">Product</h3>
          <ul class="footer-links">
            <li v-for="link in footerLinks.product" :key="link.label">
              <nuxt-link :to="link.to" class="footer-link">{{ link.label }}</nuxt-link>
            </li>
          </ul>
        </nav>

        <!-- Compliance Links -->
        <nav class="footer-section" aria-label="Compliance">
          <h3 class="footer-heading">Compliance</h3>
          <ul class="footer-links">
            <li v-for="link in footerLinks.compliance" :key="link.label">
              <nuxt-link :to="link.to" class="footer-link">{{ link.label }}</nuxt-link>
            </li>
          </ul>
        </nav>

        <!-- Legal Links -->
        <nav class="footer-section" aria-label="Legal">
          <h3 class="footer-heading">Legal</h3>
          <ul class="footer-links">
            <li v-for="link in footerLinks.legal" :key="link.label">
              <nuxt-link :to="link.to" class="footer-link">{{ link.label }}</nuxt-link>
            </li>
          </ul>
        </nav>
      </div>
    </div>

    <!-- Copyright Bar -->
    <div class="footer-bottom">
      <div class="container">
        <p class="copyright">
          &copy; {{ currentYear }} Glass Squid (Hayag). All rights reserved.
        </p>
        <p class="compliance-notice">
          Effective {{ config.public.effectiveDate }} &middot;
          <a :href="`mailto:${config.public.contactEmail}`" class="footer-link">
            {{ config.public.contactEmail }}
          </a>
        </p>
      </div>
    </div>

    <!-- Cookie Manager Trigger -->
    <button
      class="cookie-manager-trigger"
      @click="$emit('open-cookie-manager')"
      aria-label="Manage cookie preferences"
    >
      <Icon name="cookie" size="18" />
      <span>Cookie Preferences</span>
    </button>
  </footer>
</template>

<style scoped>
.footer {
  background: var(--color-bg-secondary);
  border-top: 1px solid var(--color-border);
  margin-top: auto;
}

.footer-main {
  padding: var(--space-12) 0 var(--space-8);
}

.footer-grid {
  display: grid;
  grid-template-columns: 2fr repeat(3, 1fr);
  gap: var(--space-8);
}

.footer-brand {
  max-width: 280px;
}

.footer-logo {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  text-decoration: none;
  color: var(--color-text-primary);
  margin-bottom: var(--space-3);
}

.footer-logo:hover {
  text-decoration: none;
  color: var(--color-primary-600);
}

.footer-icon {
  color: var(--color-primary-600);
}

.footer-title {
  font-size: var(--text-xl);
  font-weight: var(--font-bold);
}

.footer-tagline {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  line-height: var(--leading-relaxed);
  margin-bottom: var(--space-4);
}

.footer-social {
  display: flex;
  gap: var(--space-3);
}

.footer-social-link {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: var(--radius-full);
  background: var(--color-bg-tertiary);
  color: var(--color-text-secondary);
  transition: all var(--transition-fast);
}

.footer-social-link:hover {
  background: var(--color-primary-100);
  color: var(--color-primary-600);
  text-decoration: none;
}

.footer-section h3 {
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--color-text-primary);
  margin-bottom: var(--space-4);
}

.footer-links {
  list-style: none;
  padding: 0;
  margin: 0;
}

.footer-links li {
  margin-bottom: var(--space-2);
}

.footer-link {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  text-decoration: none;
  transition: color var(--transition-fast);
}

.footer-link:hover {
  color: var(--color-primary-600);
  text-decoration: underline;
}

.footer-bottom {
  border-top: 1px solid var(--color-border);
  padding: var(--space-4) 0;
}

.copyright {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  margin-bottom: var(--space-1);
}

.compliance-notice {
  font-size: var(--text-xs);
  color: var(--color-text-muted);
}

.compliance-notice .footer-link {
  font-size: var(--text-xs);
  color: var(--color-text-muted);
}

.compliance-notice .footer-link:hover {
  color: var(--color-primary-600);
}

/* Cookie Manager Trigger */
.cookie-manager-trigger {
  position: fixed;
  bottom: var(--space-4);
  right: var(--space-4);
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-2) var(--space-3);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--color-text-secondary);
  background: var(--color-bg-primary);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-full);
  cursor: pointer;
  box-shadow: var(--shadow-lg);
  z-index: var(--z-fixed);
  transition: all var(--transition-fast);
}

.cookie-manager-trigger:hover {
  color: var(--color-primary-600);
  border-color: var(--color-primary-300);
  background: var(--color-primary-50);
  text-decoration: none;
}

/* Mobile adjustments */
@media (max-width: 768px) {
  .footer-grid {
    grid-template-columns: 1fr 1fr;
    gap: var(--space-6);
  }

  .footer-brand {
    grid-column: span 2;
    max-width: none;
  }

  .cookie-manager-trigger {
    bottom: var(--space-3);
    right: var(--space-3);
    padding: var(--space-2) var(--space-3);
  }

  .cookie-manager-trigger span {
    display: none;
  }
}

@media (max-width: 480px) {
  .footer-grid {
    grid-template-columns: 1fr;
  }

  .footer-brand {
    grid-column: span 1;
  }
}
</style>