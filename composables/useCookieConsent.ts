/* Glass Squid - Cookie Consent Composable */
/* Browser-only storage, ready for future server sync */

import { ref, computed, readonly } from 'vue'

// Cookie consent categories
export type CookieCategory = 'necessary' | 'analytics' | 'marketing' | 'functional'

export interface CookieConsent {
  necessary: boolean
  analytics: boolean
  marketing: boolean
  functional: boolean
  timestamp: string
  version: string
}

const DEFAULT_CONSENT: CookieConsent = {
  necessary: true,  // Always true, cannot be disabled
  analytics: false,
  marketing: false,
  functional: false,
  timestamp: new Date().toISOString(),
  version: '1.0',
}

const STORAGE_KEY = 'gs_cookie_consent'
const CONSENT_VERSION = '1.0'

/**
 * Cookie consent management - browser only for now
 * Can later be extended to sync with server cookie_consent table
 */
export function useCookieConsent() {
  const consent = ref<CookieConsent>(DEFAULT_CONSENT)
  const isLoaded = ref(false)
  const showBanner = ref(false)
  const showManager = ref(false)

  // Load consent from localStorage
  function loadConsent() {
    if (import.meta.server) return

    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        const parsed = JSON.parse(stored)
        // Merge with defaults to handle version changes
        consent.value = {
          ...DEFAULT_CONSENT,
          ...parsed,
          version: CONSENT_VERSION,
          timestamp: parsed.timestamp || new Date().toISOString(),
        }
      } else {
        // No consent stored - show banner
        showBanner.value = true
      }
    } catch (e) {
      console.warn('Failed to load cookie consent:', e)
      showBanner.value = true
    } finally {
      isLoaded.value = true
    }
  }

  // Save consent to localStorage
  function saveConsent() {
    if (import.meta.server) return

    try {
      consent.value.timestamp = new Date().toISOString()
      consent.value.version = CONSENT_VERSION
      localStorage.setItem(STORAGE_KEY, JSON.stringify(consent.value))
      showBanner.value = false
      showManager.value = false
    } catch (e) {
      console.error('Failed to save cookie consent:', e)
    }
  }

  // Accept all cookies
  function acceptAll() {
    consent.value = {
      ...consent.value,
      analytics: true,
      marketing: true,
      functional: true,
    }
    saveConsent()
  }

  // Reject all non-necessary cookies
  function rejectAll() {
    consent.value = {
      ...consent.value,
      analytics: false,
      marketing: false,
      functional: false,
    }
    saveConsent()
  }

  // Toggle a specific category
  function toggleCategory(category: CookieCategory, value: boolean) {
    if (category === 'necessary') return // Cannot disable
    consent.value = {
      ...consent.value,
      [category]: value,
    }
    saveConsent()
  }

  // Open/close manager
  function openManager() {
    showManager.value = true
  }

  function closeManager() {
    showManager.value = false
  }

  // Computed helpers
  const hasConsent = computed(() => isLoaded.value)
  const analyticsEnabled = computed(() => consent.value.analytics)
  const marketingEnabled = computed(() => consent.value.marketing)
  const functionalEnabled = computed(() => consent.value.functional)

  // Future: sync with server
  async function syncWithServer(userId?: string) {
    // TODO: Implement when backend has cookie_consent table
    // await $fetch('/api/cookie-consent', {
    //   method: 'POST',
    //   body: { consent: consent.value, userId },
    // })
  }

  return {
    // State
    consent: readonly(consent),
    isLoaded: readonly(isLoaded),
    showBanner: readonly(showBanner),
    showManager: readonly(showManager),

    // Computed
    hasConsent,
    analyticsEnabled,
    marketingEnabled,
    functionalEnabled,

    // Actions
    loadConsent,
    acceptAll,
    rejectAll,
    toggleCategory,
    openManager,
    closeManager,
    syncWithServer,
  }
}

// Auto-load on client
if (import.meta.client) {
  // Load immediately
  const { loadConsent } = useCookieConsent()
  loadConsent()
}