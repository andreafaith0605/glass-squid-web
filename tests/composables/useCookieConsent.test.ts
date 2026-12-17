import { describe, expect, it, vi } from 'vitest'
import { preferenceKey, useCookieConsent } from '../../composables/useCookieConsent'
import { deletionDraft } from '../../composables/deletionDraft'

describe('Cookie preferences', () => {
  it('asks before saving and remembers across reloads', () => {
    const first = useCookieConsent()
    first.load()
    expect(first.visible.value).toBe(true)
    expect(localStorage.length).toBe(0)
    first.saveConsent(true)
    expect(localStorage.getItem(preferenceKey)).toBe('essential-only:v2')
    const next = useCookieConsent()
    next.load()
    expect(next.visible.value).toBe(false)
    expect(next.remembered.value).toBe(true)
  })

  it('removes only the preference and dismisses for this visit', () => {
    localStorage.setItem('unrelated', 'keep')
    const state = useCookieConsent()
    state.saveConsent(true)
    state.saveConsent(false)
    expect(state.visible.value).toBe(false)
    expect(localStorage.getItem(preferenceKey)).toBeNull()
    expect(localStorage.getItem('unrelated')).toBe('keep')
    state.load()
    expect(state.visible.value).toBe(true)
  })

  it('asks again for unrecognized or obsolete choices', () => {
    localStorage.setItem(preferenceKey, 'invalid')
    const state = useCookieConsent()
    state.load()
    expect(state.visible.value).toBe(true)
  })

  it('allows reading when storage is blocked', () => {
    const blocked = () => { throw new Error('blocked') }
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(blocked)
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(blocked)
    const state = useCookieConsent()
    state.load()
    expect(state.visible.value).toBe(true)
    state.saveConsent(true)
    expect(state.failed.value).toBe(true)
    expect(state.visible.value).toBe(false)
  })
})

it('prepares the request without guessing a recipient', () => {
  const draft = new URL(deletionDraft(''))
  expect(draft.protocol).toBe('mailto:')
  expect(draft.pathname).toBe('')
  expect(draft.searchParams.get('subject')).toBe('Hayag data deletion request')
  expect(draft.searchParams.get('body')).toContain('this email address')
})
