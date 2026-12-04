<script setup lang="ts">
import { Navbar } from '#components'
import { Footer } from '#components'
import { useCookieConsent } from '#imports'

const { showManager, openManager } = useCookieConsent()

function handleOpenCookieManager() {
  openManager()
}
</script>

<template>
  <div class="legal-layout">
    <Navbar />
    
    <main class="legal-main" role="main">
      <div class="container">
        <slot />
      </div>
    </main>

    <Footer @open-cookie-manager="handleOpenCookieManager" />

    <!-- Cookie Consent Banner -->
    <div v-if="showManager" class="cookie-banner" role="dialog" aria-labelledby="cookie-title" aria-describedby="cookie-desc">
      <div class="cookie-content container">
        <h2 id="cookie-title" class="cookie-title">Cookie Preferences</h2>
        <p id="cookie-desc" class="cookie-desc">
          We use cookies to enhance your experience. Necessary cookies are required for the site to function. 
          You can choose which optional categories to allow.
        </p>
        
        <div class="cookie-categories">
          <div class="cookie-category">
            <label class="cookie-label">
              <input type="checkbox" checked disabled />
              <span class="cookie-label-text">
                <strong>Necessary</strong>
                <span>Required for core functionality like security and authentication. Cannot be disabled.</span>
              </span>
            </label>
          </div>
          
          <div class="cookie-category">
            <label class="cookie-label">
              <input type="checkbox" v-model="consent.analytics" @change="saveConsent" />
              <span class="cookie-label-text">
                <strong>Analytics</strong>
                <span>Help us understand how visitors use our site to improve the experience.</span>
              </span>
            </label>
          </div>
          
          <div class="cookie-category">
            <label class="cookie-label">
              <input type="checkbox" v-model="consent.marketing" @change="saveConsent" />
              <span class="cookie-label-text">
                <strong>Marketing</strong>
                <span>Used to deliver personalized advertisements and measure campaign effectiveness.</span>
              </span>
            </label>
          </div>
          
          <div class="cookie-category">
            <label class="cookie-label">
              <input type="checkbox" v-model="consent.functional" @change="saveConsent" />
              <span class="cookie-label-text">
                <strong>Functional</strong>
                <span>Enable enhanced features like saved preferences and personalized content.</span>
              </span>
            </label>
          </div>
        </div>

        <div class="cookie-actions">
          <button class="btn btn-secondary" @click="rejectAll">Reject All</button>
          <button class="btn btn-primary" @click="acceptAll">Accept All</button>
          <button class="btn btn-outline" @click="closeManager">Save Preferences</button>
        </div>
      </div>
    </div>

    <div v-if="showManager" class="cookie-backdrop" @click="closeManager" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useCookieConsent } from '#imports'

const { 
  consent, 
  showManager, 
  acceptAll, 
  rejectAll, 
  saveConsent,
  closeManager 
} = useCookieConsent()
</script>

<style scoped>
.legal-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.legal-main {
  flex: 1;
  padding: var(--space-8) 0;
}

.cookie-banner {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: var(--z-modal);
  background: var(--color-bg-primary);
  border-top: 1px solid var(--color-border);
  box-shadow: var(--shadow-xl);
  padding: var(--space-6) 0;
  max-height: 85vh;
  overflow-y: auto;
  animation: slideUp var(--transition-normal) ease-out;
}

.cookie-content {
  max-width: 600px;
}

.cookie-title {
  font-size: var(--text-xl);
  margin-bottom: var(--space-2);
}

.cookie-desc {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  margin-bottom: var(--space-6);
}

.cookie-categories {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  margin-bottom: var(--space-6);
}

.cookie-category {
  padding: var(--space-3);
  background: var(--color-bg-secondary);
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-border);
}

.cookie-label {
  display: flex;
  align-items: flex-start;
  gap: var(--space-3);
  cursor: pointer;
}

.cookie-label input[type="checkbox"] {
  margin-top: 2px;
  width: 18px;
  height: 18px;
  accent-color: var(--color-primary-600);
}

.cookie-label-text {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
}

.cookie-label-text strong {
  font-size: var(--text-sm);
  color: var(--color-text-primary);
}

.cookie-label-text span {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
}

.cookie-actions {
  display: flex;
  gap: var(--space-3);
  justify-content: flex-end;
  flex-wrap: wrap;
}

.cookie-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: var(--z-modal-backdrop);
  animation: fadeIn var(--transition-fast) ease-out;
}

@media (max-width: 640px) {
  .cookie-banner {
    padding: var(--space-4) 0;
    max-height: 90vh;
  }

  .cookie-content {
    padding: 0 var(--space-4);
  }

  .cookie-actions {
    flex-direction: column;
  }

  .cookie-actions .btn {
    width: 100%;
  }
}
</style>