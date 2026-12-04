import { describe, it, expect, vi, beforeEach } from 'vitest'

// Mock localStorage
const localStorageMock = {
  getItem: vi.fn(),
  setItem: vi.fn(),
  removeItem: vi.fn(),
  clear: vi.fn(),
}

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
  writable: true,
})

// Mock import.meta.server
Object.defineProperty(globalThis, 'import', {
  value: {
    meta: {
      server: false,
      client: true,
    },
  },
  writable: true,
})

// Import after mocks
import { useCookieConsent } from '~/composables/useCookieConsent'

describe('useCookieConsent', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    localStorageMock.getItem.mockReset()
    localStorageMock.setItem.mockReset()
    localStorageMock.removeItem.mockReset()
    localStorageMock.clear.mockReset()
  })

  it('returns default consent when nothing stored', () => {
    localStorageMock.getItem.mockReturnValue(null)
    const { consent } = useCookieConsent()
    expect(consent.value.necessary).toBe(true)
    expect(consent.value.analytics).toBe(false)
    expect(consent.value.marketing).toBe(false)
    expect(consent.value.functional).toBe(false)
  })

  it('loads consent from localStorage', () => {
    const storedConsent = {
      necessary: true,
      analytics: true,
      marketing: false,
      functional: true,
      timestamp: '2026-01-01T00:00:00.000Z',
      version: '1.0',
    }
    localStorageMock.getItem.mockReturnValue(JSON.stringify(storedConsent))

    const { consent, loadConsent } = useCookieConsent()
    loadConsent()

    expect(consent.value.analytics).toBe(true)
    expect(consent.value.functional).toBe(true)
  })

  it('acceptAll sets all categories to true', () => {
    localStorageMock.getItem.mockReturnValue(null)
    const { consent, acceptAll } = useCookieConsent()
    acceptAll()
    expect(consent.value.analytics).toBe(true)
    expect(consent.value.marketing).toBe(true)
    expect(consent.value.functional).toBe(true)
    expect(localStorageMock.setItem).toHaveBeenCalled()
  })

  it('rejectAll sets optional categories to false', () => {
    localStorageMock.getItem.mockReturnValue(null)
    const { consent, rejectAll } = useCookieConsent()
    rejectAll()
    expect(consent.value.analytics).toBe(false)
    expect(consent.value.marketing).toBe(false)
    expect(consent.value.functional).toBe(false)
    expect(consent.value.necessary).toBe(true)
  })

  it('toggleCategory updates specific category', () => {
    localStorageMock.getItem.mockReturnValue(null)
    const { consent, toggleCategory } = useCookieConsent()
    toggleCategory('analytics', true)
    expect(consent.value.analytics).toBe(true)
    toggleCategory('analytics', false)
    expect(consent.value.analytics).toBe(false)
  })

  it('does not allow toggling necessary category', () => {
    localStorageMock.getItem.mockReturnValue(null)
    const { consent, toggleCategory } = useCookieConsent()
    toggleCategory('necessary', false)
    expect(consent.value.necessary).toBe(true)
  })

  it('openManager and closeManager toggle showManager', () => {
    localStorageMock.getItem.mockReturnValue(null)
    const { showManager, openManager, closeManager } = useCookieConsent()
    expect(showManager.value).toBe(false)
    openManager()
    expect(showManager.value).toBe(true)
    closeManager()
    expect(showManager.value).toBe(false)
  })
})