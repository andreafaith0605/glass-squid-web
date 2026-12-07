<script setup lang="ts">
import { UiIcon as Icon } from '#components'
import { UiButton as Button } from '#components'
import { useRuntimeConfig } from '#app'

const config = useRuntimeConfig()

const features = [
  {
    icon: 'shield',
    title: 'Transparent Records',
    description: 'Every transaction is verified by a second officer. Members see the same budget and receipts as officers.',
  },
  {
    icon: 'fileText',
    title: 'Complete Audit Trail',
    description: 'Tamper-resistant history logs every financial action, membership change, and budget update with actor and timestamp.',
  },
  {
    icon: 'cookie',
    title: 'Privacy by Design',
    description: 'DPA compliant. Receipts in private storage. No surveillance. No data sold. You own your organization\'s data.',
  },
]

const stats = [
  { label: 'Organizations', value: '50+' },
  { label: 'Transactions', value: '10,000+' },
  { label: 'Receipts Stored', value: '5,000+' },
  { label: 'Active Members', value: '2,000+' },
]
</script>

<template>
  <div class="home-page">
    <!-- Hero Section -->
    <section class="hero" aria-labelledby="hero-title">
      <div class="container">
        <div class="hero-content">
          <div class="hero-badge">
            <Icon name="shield" size="16" />
            <span>DPA Compliant &bull; Open Source &bull; Student-Focused</span>
          </div>
          
          <h1 id="hero-title" class="hero-title">
            Transparent Expense Tracking for <br />
            <span class="hero-highlight">Student Organizations</span>
          </h1>
          
          <p class="hero-description">
            Glass Squid gives student organizations one transparent record of their funds. 
            Officers record transactions, a different officer verifies them, and members can see 
            the same budget and supporting receipts — all without handling real money.
          </p>
          
          <div class="hero-actions">
            <Button size="lg" @click="$router.push('/dashboard')">
              Get Started
              <Icon name="chevronRight" size="18" />
            </Button>
            <Button variant="outline" size="lg" @click="$router.push('/legal/privacy')">
              View Compliance
            </Button>
          </div>

          <div class="hero-stats">
            <div v-for="stat in stats" :key="stat.label" class="stat">
              <span class="stat-value">{{ stat.value }}</span>
              <span class="stat-label">{{ stat.label }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="features" aria-labelledby="features-title">
      <div class="container">
        <header class="section-header">
          <h2 id="features-title" class="section-title">Built for Transparency</h2>
          <p class="section-description">
            Every feature is designed around the core principle: members deserve to see where their money goes.
          </p>
        </header>
        
        <div class="features-grid">
          <article v-for="feature in features" :key="feature.title" class="feature-card">
            <div class="feature-icon">
              <Icon :name="feature.icon" size="28" />
            </div>
            <h3 class="feature-title">{{ feature.title }}</h3>
            <p class="feature-description">{{ feature.description }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- How It Works -->
    <section class="how-it-works" aria-labelledby="how-title">
      <div class="container">
        <header class="section-header">
          <h2 id="how-title" class="section-title">How It Works</h2>
        </header>
        
        <ol class="steps">
          <li class="step">
            <span class="step-number">1</span>
            <div class="step-content">
              <h3 class="step-title">Admin Creates Organization</h3>
              <p>Admin sets up the organization and adds members with Officer or Member roles.</p>
            </div>
          </li>
          <li class="step">
            <span class="step-number">2</span>
            <div class="step-content">
              <h3 class="step-title">Officers Set Budget</h3>
              <p>Create expense categories with allocations. The system creates a Fines category automatically.</p>
            </div>
          </li>
          <li class="step">
            <span class="step-number">3</span>
            <div class="step-content">
              <h3 class="step-title">Record Transactions</h3>
              <p>Officers add income/expenses with receipts. Every expense requires a receipt.</p>
            </div>
          </li>
          <li class="step">
            <span class="step-number">4</span>
            <div class="step-content">
              <h3 class="step-title">Verify & Track</h3>
              <p>A different officer verifies each transaction. Members see real-time dashboard and history.</p>
            </div>
          </li>
        </ol>
      </div>
    </section>

    <!-- Compliance Notice -->
    <section class="compliance-notice" aria-labelledby="compliance-title">
      <div class="container">
        <div class="compliance-card">
          <Icon name="shield" size="28" class="compliance-icon" />
          <h3 id="compliance-title" class="compliance-title">Privacy & Compliance First</h3>
          <p class="compliance-description">
            Glass Squid (Hayag) is built with privacy by design. We comply with the Data Privacy Act of 2012.
            Read our <nuxt-link to="/legal/privacy" class="compliance-link">Privacy Policy</nuxt-link>, 
            <nuxt-link to="/legal/terms" class="compliance-link">Terms of Service</nuxt-link>, and 
            <nuxt-link to="/legal/cookies" class="compliance-link">Cookie Policy</nuxt-link>.
          </p>
          <p class="compliance-meta">
            Effective {{ config.public.effectiveDate }} &middot; 
            Contact: <a :href="`mailto:${config.public.contactEmail}`">{{ config.public.contactEmail }}</a>
          </p>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* Hero */
.hero {
  padding: var(--space-16) 0;
  background: linear-gradient(180deg, var(--color-primary-50) 0%, var(--color-bg-primary) 100%);
}

.hero-content {
  max-width: 800px;
  margin: 0 auto;
  text-align: center;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-1) var(--space-3);
  font-size: var(--text-sm);
  color: var(--color-primary-700);
  background: var(--color-primary-100);
  border-radius: var(--radius-full);
  margin-bottom: var(--space-6);
}

.hero-title {
  font-size: clamp(var(--text-3xl), 5vw, var(--text-5xl));
  font-weight: var(--font-bold);
  line-height: var(--leading-tight);
  margin-bottom: var(--space-6);
  color: var(--color-text-primary);
}

.hero-highlight {
  color: var(--color-primary-700);
}

.hero-description {
  font-size: var(--text-lg);
  color: var(--color-text-secondary);
  margin-bottom: var(--space-8);
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

.hero-actions {
  display: flex;
  gap: var(--space-4);
  justify-content: center;
  flex-wrap: wrap;
  margin-bottom: var(--space-12);
}

.hero-stats {
  display: flex;
  justify-content: center;
  gap: var(--space-8);
  flex-wrap: wrap;
  padding-top: var(--space-8);
  border-top: 1px solid var(--color-border);
}

.stat {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 100px;
}

.stat-value {
  font-size: var(--text-3xl);
  font-weight: var(--font-bold);
  color: var(--color-primary-600);
  line-height: 1;
}

.stat-label {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  margin-top: var(--space-1);
}

/* Features */
.features {
  padding: var(--space-16) 0;
}

.section-header {
  text-align: center;
  max-width: 700px;
  margin: 0 auto var(--space-12);
}

.section-title {
  margin-bottom: var(--space-3);
}

.section-description {
  font-size: var(--text-lg);
  color: var(--color-text-secondary);
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: var(--space-6);
}

.feature-card {
  padding: var(--space-6);
  background: var(--color-bg-primary);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xl);
  transition: all var(--transition-normal);
}

.feature-card:hover {
  border-color: var(--color-primary-200);
  box-shadow: var(--shadow-lg);
  transform: translateY(-2px);
}

.feature-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 56px;
  height: 56px;
  background: var(--color-primary-100);
  color: var(--color-primary-600);
  border-radius: var(--radius-xl);
  margin-bottom: var(--space-4);
}

.feature-title {
  font-size: var(--text-lg);
  margin-bottom: var(--space-2);
}

.feature-description {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  margin: 0;
}

/* How It Works */
.how-it-works {
  padding: var(--space-16) 0;
  background: var(--color-bg-secondary);
}

.steps {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: var(--space-6);
  counter-reset: step;
}

.step {
  display: flex;
  gap: var(--space-4);
  padding: var(--space-6);
  background: var(--color-bg-primary);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xl);
}

.step-number {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  font-size: var(--text-xl);
  font-weight: var(--font-bold);
  color: white;
  background: var(--color-primary-600);
  border-radius: var(--radius-full);
}

.step-content {
  flex: 1;
}

.step-title {
  font-size: var(--text-lg);
  margin-bottom: var(--space-2);
}

.step-content p {
  margin: 0;
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
}

/* Compliance Notice */
.compliance-notice {
  padding: var(--space-12) 0;
}

.compliance-card {
  display: flex;
  align-items: flex-start;
  gap: var(--space-4);
  max-width: 800px;
  margin: 0 auto;
  padding: var(--space-6);
  background: var(--color-primary-50);
  border: 1px solid var(--color-primary-200);
  border-radius: var(--radius-xl);
  text-align: left;
}

.compliance-icon {
  flex-shrink: 0;
  color: var(--color-primary-600);
  margin-top: 2px;
}

.compliance-title {
  font-size: var(--text-xl);
  margin-bottom: var(--space-2);
}

.compliance-description {
  margin: 0 0 var(--space-3);
  color: var(--color-text-secondary);
}

.compliance-link {
  font-weight: var(--font-medium);
}

.compliance-meta {
  margin: 0;
  font-size: var(--text-sm);
  color: var(--color-text-muted);
}

.compliance-meta a {
  font-weight: var(--font-medium);
}

/* Mobile adjustments */
@media (max-width: 768px) {
  .hero {
    padding: var(--space-10) 0;
  }

  .hero-stats {
    gap: var(--space-6);
  }

  .stat {
    min-width: 80px;
  }

  .features-grid {
    grid-template-columns: 1fr;
  }

  .step {
    flex-direction: column;
    align-items: flex-start;
  }

  .step-number {
    margin-bottom: var(--space-2);
  }
}
</style>