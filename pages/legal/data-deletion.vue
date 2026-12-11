<script setup lang="ts">
import { useRuntimeConfig } from '#app'
import { ref, computed } from 'vue'
import { UiButton as Button } from '#components'
import { UiIcon as Icon } from '#components'

definePageMeta({ layout: 'legal' })

const config = useRuntimeConfig()

const lastUpdated = 'December 4, 2026'
const effectiveDate = config.public.effectiveDate
const contactEmail = config.public.contactEmail
const appUrl = config.public.appUrl

const deletionTypes = [
  {
    type: 'My Personal Account Data',
    description: 'Deletes your account profile, auth linkage, and membership records. Your organization\'s financial data remains.',
    scope: 'Personal data only',
    reversible: 'No — account cannot be recovered',
  },
  {
    type: 'My Fines History',
    description: 'Removes your fine records (issued, paid, waived). Organization totals are adjusted.',
    scope: 'Personal fine data',
    reversible: 'No',
  },
  {
    type: 'All My Data (Right to Erasure)',
    description: 'Complete erasure of all your personal data across all organizations per DPA Art. 18 / GDPR Art. 17.',
    scope: 'All personal data',
    reversible: 'No',
  },
]

const retainedData = [
  'Financial transactions you created (voided, not deleted — audit trail)',
  'Audit log entries showing your actions (append-only, tamper-resistant)',
  'Receipts you uploaded (linked to organization transactions)',
  'Organization budget categories and allocations you created',
  'Aggregated organization totals (your individual identity removed)',
]

const steps = [
  { number: 1, title: 'Submit Request', description: 'Fill the form below with your registered email' },
  { number: 2, title: 'Verification', description: 'We verify your identity via email link' },
  { number: 3, title: 'Processing', description: 'Data deleted within 30 days per DPA' },
  { number: 4, title: 'Confirmation', description: 'You receive confirmation when complete' },
]

const email = ref('')
const selectedType = ref('My Personal Account Data')
const confirmUnderstood = ref(false)
const submitStatus = ref<'idle' | 'loading' | 'success' | 'error'>('idle')
const submitMessage = ref('')

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

function isSchoolEmail(email: string) {
  // Check for common school email patterns
  return /\.edu(\.\w+)?$/.test(email) || /\.ph$/.test(email) || /student/i.test(email)
}

function prefillEmail() {
  // In a real app, this would come from the authenticated user's session
  // For now, we'll use a placeholder that the user can edit
  email.value = 'student@university.edu.ph'
}

async function submitRequest() {
  if (!isValidEmail(email.value)) {
    submitStatus.value = 'error'
    submitMessage.value = 'Please enter a valid email address'
    return
  }
  if (!confirmUnderstood.value) {
    submitStatus.value = 'error'
    submitMessage.value = 'You must confirm you understand this action is irreversible'
    return
  }

  submitStatus.value = 'loading'
  submitMessage.value = 'Submitting...'

  try {
    // In production, call API endpoint
    // await $fetch('/api/data-deletion', {
    //   method: 'POST',
    //   body: { email: email.value, type: selectedType.value }
    // })
    
    // Simulate API call
    await new Promise(r => setTimeout(r, 1500))
    
    submitStatus.value = 'success'
    submitMessage.value = `Deletion request submitted for ${email.value}. Check your email for verification link.`
  } catch {
    submitStatus.value = 'error'
    submitMessage.value = 'Failed to submit. Please try again or contact support.'
  }
}
</script>

<template>
  <div class="legal-page data-deletion-page">
    <header class="legal-header">
      <div class="container">
        <h1>Data Deletion Request</h1>
        <p class="legal-meta">Last updated: {{ lastUpdated }} &bull; Effective: {{ effectiveDate }}</p>
      </div>
    </header>

    <section class="legal-section">
      <div class="container">
        <h2>1. Your Right to Erasure</h2>
        <p>
          Under the Data Privacy Act of 2012 (Section 18) and GDPR Article 17, you have the right to request 
          deletion of your personal data. Glass Squid honors this right through the form below.
        </p>
        <p class="legal-note">
          <strong>Important:</strong> Glass Squid uses <strong>append-only, tamper-resistant audit logs</strong>. 
          Financial transactions you created cannot be deleted — they are voided and excluded from totals, 
          but the record remains for organizational accountability. Only your <strong>personal identifiers</strong> 
          are removed from these records.
        </p>
      </div>
    </section>

    <section class="legal-section">
      <div class="container">
        <h2>2. What Can Be Deleted</h2>
        <div class="deletion-options">
          <article 
            v-for="option in deletionTypes" 
            :key="option.type" 
            class="deletion-option"
            :class="{ selected: selectedType === option.type }"
            @click="selectedType = option.type"
          >
            <div class="deletion-option-header">
              <input 
                type="radio" 
                :name="'deletion-type'" 
                :id="option.type" 
                :value="option.type" 
                v-model="selectedType"
                class="radio-input"
              />
              <label :for="option.type" class="deletion-option-label">
                <strong>{{ option.type }}</strong>
                <span class="deletion-scope">{{ option.scope }}</span>
              </label>
            </div>
            <p class="deletion-desc">{{ option.description }}</p>
            <p class="deletion-reversible"><strong>Reversible:</strong> {{ option.reversible }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="legal-section">
      <div class="container">
        <h2>3. What Is Retained (Cannot Be Deleted)</h2>
        <p>
          The following data is retained for organizational accountability and legal compliance, 
          but your <strong>personal identifiers are removed or pseudonymized</strong>:
        </p>
        <ul class="retained-list">
          <li v-for="item in retainedData" :key="item">{{ item }}</li>
        </ul>
        <p class="legal-note">
          This retention is permitted under DPA Section 13(d) (legal obligation) and GDPR Article 17(3)(b) 
          (compliance with legal obligation).
        </p>
      </div>
    </section>

    <section class="legal-section">
      <div class="container">
        <h2>4. Deletion Process</h2>
        <ol class="process-steps">
          <li v-for="step in steps" :key="step.number" class="process-step">
            <span class="step-number">{{ step.number }}</span>
            <div class="step-content">
              <h4>{{ step.title }}</h4>
              <p>{{ step.description }}</p>
            </div>
          </li>
        </ol>
        <p>Timeline: We process requests within <strong>30 days</strong> as required by DPA.</p>
      </div>
    </section>

    <section class="legal-section">
      <div class="container">
        <h2>5. Submit Request</h2>
        <div class="deletion-form">
          <div class="form-group">
            <label for="email">Your Registered Email</label>
            <div class="email-input-group">
              <input
                id="email"
                type="email"
                v-model="email"
                placeholder="student@university.edu.ph"
                autocomplete="email"
                :disabled="submitStatus === 'loading'"
                class="form-input"
                @blur="isValidEmail(email)"
              />
              <Button 
                variant="outline" 
                size="sm" 
                @click="prefillEmail"
                :disabled="submitStatus === 'loading'"
              >
                <Icon name="mail" size="16" />
                Use My Email
              </Button>
            </div>
            <p class="form-hint">Must match the email used for your Glass Squid account</p>
          </div>

          <div class="form-group">
            <label>Deletion Type</label>
            <div class="radio-group">
              <label v-for="option in deletionTypes" :key="option.type" class="radio-label">
                <input
                  type="radio"
                  :name="'deletion-type'"
                  :value="option.type"
                  v-model="selectedType"
                  class="radio-input"
                />
                <span>{{ option.type }}</span>
              </label>
            </div>
          </div>

          <div class="form-group">
            <label class="checkbox-label">
              <input
                type="checkbox"
                v-model="confirmUnderstood"
                class="checkbox-input"
              />
              <span>
                I understand this action is <strong>irreversible</strong>. My personal data will be permanently 
                removed and cannot be recovered. Financial records I created will remain voided in the audit trail 
                with my identity removed.
              </span>
            </label>
          </div>

          <div class="form-actions">
            <Button 
              :disabled="submitStatus === 'loading' || !isValidEmail(email) || !confirmUnderstood"
              @click="submitRequest"
              size="lg"
              class="submit-btn"
            >
              <span v-if="submitStatus === 'loading'">
                <Icon name="chevronRight" size="18" class="spinning" />
                Submitting...
              </span>
              <span v-else>Submit Deletion Request</span>
            </Button>
          </div>

          <div class="form-status" :class="submitStatus">
            <Icon v-if="submitStatus === 'success'" name="check" size="20" class="success-icon" />
            <Icon v-if="submitStatus === 'error'" name="alert" size="20" class="error-icon" />
            <p v-if="submitStatus !== 'idle'">{{ submitMessage }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="legal-section">
      <div class="container">
        <h2>6. After Submission</h2>
        <ul>
          <li>You receive an email with a verification link (valid 24 hours)</li>
          <li>Click the link to confirm the request</li>
          <li>We process deletion within 30 days</li>
          <li>You receive confirmation when complete</li>
          <li>If you don't verify, the request expires</li>
        </ul>
      </div>
    </section>

    <section class="legal-section">
      <div class="container">
        <h2>7. Contact</h2>
        <p>
          Questions about data deletion?<br />
          <a :href="`mailto:${contactEmail}`">{{ contactEmail }}</a>
        </p>
        <p class="legal-note">
          You can also contact the National Privacy Commission (NPC) Philippines at 
          <a href="https://www.privacy.gov.ph" target="_blank" rel="noopener">privacy.gov.ph</a> 
          if you believe your rights have been violated.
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

.legal-section h4 {
  font-size: var(--text-lg);
  margin-bottom: var(--space-2);
}

.legal-section p {
  margin-bottom: var(--space-4);
}

.legal-section ul {
  margin-bottom: var(--space-4);
  padding-left: var(--space-6);
}

.legal-section ol {
  margin-bottom: var(--space-4);
  padding-left: var(--space-6);
}

.legal-section li {
  margin-bottom: var(--space-2);
}

.legal-section strong {
  color: var(--color-text-primary);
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

/* Deletion Options */
.deletion-options {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: var(--space-4);
  margin-top: var(--space-4);
}

.deletion-option {
  padding: var(--space-5);
  background: var(--color-bg-primary);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-xl);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.deletion-option:hover {
  border-color: var(--color-primary-300);
}

.deletion-option.selected {
  border-color: var(--color-primary-500);
  background: var(--color-primary-50);
}

.deletion-option-header {
  display: flex;
  align-items: flex-start;
  gap: var(--space-3);
  margin-bottom: var(--space-2);
}

.radio-input {
  margin-top: 2px;
  width: 18px;
  height: 18px;
  accent-color: var(--color-primary-600);
  flex-shrink: 0;
}

.deletion-option-label {
  flex: 1;
  cursor: pointer;
}

.deletion-scope {
  display: block;
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  font-weight: var(--font-normal);
  margin-top: var(--space-1);
}

.deletion-desc {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  margin: 0 0 var(--space-2);
}

.deletion-reversible {
  font-size: var(--text-xs);
  color: var(--color-warning);
  margin: 0;
}

/* Retained List */
.retained-list {
  list-style: none;
  padding: 0;
}

.retained-list li {
  padding: var(--space-3) var(--space-4);
  margin: var(--space-2) 0;
  background: var(--color-error-light);
  border: 1px solid var(--color-error);
  border-radius: var(--radius-md);
  font-size: var(--text-sm);
  color: var(--color-error);
}

/* Process Steps */
.process-steps {
  counter-reset: step;
  margin: var(--space-6) 0;
}

.process-step {
  display: flex;
  gap: var(--space-4);
  padding: var(--space-4);
  background: var(--color-bg-secondary);
  border-radius: var(--radius-lg);
  margin-bottom: var(--space-3);
  counter-increment: step;
}

.step-number {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  font-size: var(--text-lg);
  font-weight: var(--font-bold);
  color: white;
  background: var(--color-primary-600);
  border-radius: var(--radius-full);
}

.step-content h4 {
  margin: 0 0 var(--space-1);
  font-size: var(--text-base);
}

.step-content p {
  margin: 0;
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
}

/* Deletion Form */
.deletion-form {
  max-width: 500px;
  margin-top: var(--space-4);
}

.form-group {
  margin-bottom: var(--space-6);
}

.form-group label {
  display: block;
  font-weight: var(--font-medium);
  margin-bottom: var(--space-2);
  color: var(--color-text-primary);
}

.email-input-group {
  display: flex;
  gap: var(--space-2);
  flex-wrap: wrap;
}

.form-input {
  flex: 1;
  min-width: 200px;
  padding: var(--space-2) var(--space-3);
  font-family: inherit;
  font-size: var(--text-base);
  color: var(--color-text-primary);
  background: var(--color-bg-primary);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
}

.form-input:focus {
  outline: none;
  border-color: var(--color-primary-500);
  box-shadow: 0 0 0 3px var(--color-primary-100);
}

.form-hint {
  margin: var(--space-1) 0 0;
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
}

.radio-group {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.radio-label {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  cursor: pointer;
  padding: var(--space-2);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  transition: all var(--transition-fast);
}

.radio-label:hover {
  border-color: var(--color-primary-300);
  background: var(--color-primary-50);
}

.radio-label :checked + span {
  font-weight: var(--font-medium);
  color: var(--color-primary-700);
}

.checkbox-label {
  display: flex;
  align-items: flex-start;
  gap: var(--space-2);
  cursor: pointer;
  font-weight: var(--font-normal);
  color: var(--color-text-secondary);
  line-height: var(--leading-relaxed);
}

.checkbox-input {
  margin-top: 2px;
  width: 18px;
  height: 18px;
  accent-color: var(--color-primary-600);
  flex-shrink: 0;
}

.checkbox-label strong {
  color: var(--color-error);
}

.form-actions {
  margin-top: var(--space-4);
}

.submit-btn {
  width: 100%;
}

.spinning {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.form-status {
  margin-top: var(--space-4);
  padding: var(--space-3);
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

.form-status.success {
  background: var(--color-success-light);
  border: 1px solid var(--color-success);
  color: var(--color-success);
}

.form-status.error {
  background: var(--color-error-light);
  border: 1px solid var(--color-error);
  color: var(--color-error);
}

.form-status p {
  margin: 0;
  font-size: var(--text-sm);
}

.success-icon {
  flex-shrink: 0;
}

.error-icon {
  flex-shrink: 0;
}

@media (max-width: 640px) {
  .legal-header h1 {
    font-size: var(--text-3xl);
  }

  .legal-section h2 {
    font-size: var(--text-xl);
  }

  .email-input-group {
    flex-direction: column;
  }

  .form-input {
    width: 100%;
  }
}
</style>
