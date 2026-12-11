import { describe, it, expect, vi, beforeEach } from 'vitest'

describe('useCookieConsent', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('returns default consent when nothing stored', async () => {
    vi.mocked(window.localStorage.getItem).mockReturnValue(null)
    const { useCookieConsent } = await import('../../composables/useCookieConsent')
    const { consent } = useCookieConsent()
    expect(consent.value.necessary).toBe(true)
    expect(consent.value.analytics).toBe(false)
    expect(consent.value.marketing).toBe(false)
    expect(consent.value.functional).toBe(false)
  })

  it('loads consent from localStorage', async () => {
    const storedConsent = {
      necessary: true,
      analytics: true,
      marketing: false,
      functional: true,
      timestamp: '2026-01-01T00:00:00.000Z',
      version: '1.0',
    }
    vi.mocked(window.localStorage.getItem).mockReturnValue(JSON.stringify(storedConsent))

    const { useCookieConsent } = await import('../../composables/useCookieConsent')
    const { consent, loadConsent } = useCookieConsent()
    loadConsent()

    expect(consent.value.analytics).toBe(true)
    expect(consent.value.functional).toBe(true)
  })

  it('acceptAll sets all categories to true', async () => {
    vi.mocked(window.localStorage.getItem).mockReturnValue(null)
    const { useCookieConsent } = await import('../../composables/useCookieConsent')
    const { consent, acceptAll } = useCookieConsent()
    acceptAll()
    expect(consent.value.analytics).toBe(true)
    expect(consent.value.marketing).toBe(true)
    expect(consent.value.functional).toBe(true)
    expect(window.localStorage.setItem).toHaveBeenCalled()
  })

  it('rejectAll sets optional categories to false', async () => {
    vi.mocked(window.localStorage.getItem).mockReturnValue(null)
    const { useCookieConsent } = await import('../../composables/useCookieConsent')
    const { consent, rejectAll } = useCookieConsent()
    rejectAll()
    expect(consent.value.analytics).toBe(false)
    expect(consent.value.marketing).toBe(false)
    expect(consent.value.functional).toBe(false)
    expect(consent.value.necessary).toBe(true)
  })

  it('toggleCategory updates specific category', async () => {
    vi.mocked(window.localStorage.getItem).mockReturnValue(null)
    const { useCookieConsent } = await import('../../composables/useCookieConsent')
    const { consent, toggleCategory } = useCookieConsent()
    toggleCategory('analytics', true)
    expect(consent.value.analytics).toBe(true)
    toggleCategory('analytics', false)
    expect(consent.value.analytics).toBe(false)
  })

  it('does not allow toggling necessary category', async () => {
    vi.mocked(window.localStorage.getItem).mockReturnValue(null)
    const { useCookieConsent } = await import('../../composables/useCookieConsent')
    const { consent, toggleCategory } = useCookieConsent()
    toggleCategory('necessary', false)
    expect(consent.value.necessary).toBe(true)
  })

  it('openManager and closeManager toggle showManager', async () => {
    vi.mocked(window.localStorage.getItem).mockReturnValue(null)
    const { useCookieConsent } = await import('../../composables/useCookieConsent')
    const { showManager, openManager, closeManager } = useCookieConsent()
    expect(showManager.value).toBe(false)
    openManager()
    expect(showManager.value).toBe(true)
    closeManager()
    expect(showManager.value).toBe(false)
  })
})