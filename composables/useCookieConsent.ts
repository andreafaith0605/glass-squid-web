import { ref } from 'vue'

export const preferenceKey = 'gs_cookie_consent'
const savedChoice = 'essential-only:v2'

export function useCookieConsent() {
  const visible = ref(false)
  const remembered = ref(false)
  const failed = ref(false)

  function load() {
    try {
      remembered.value = localStorage.getItem(preferenceKey) === savedChoice
    }
    catch {
      remembered.value = false
    }
    visible.value = !remembered.value
  }

  function saveConsent(remember: boolean) {
    try {
      if (remember) localStorage.setItem(preferenceKey, savedChoice)
      else localStorage.removeItem(preferenceKey)
      remembered.value = remember
      failed.value = false
    }
    catch {
      failed.value = true
    }
    visible.value = false
  }

  return { visible, remembered, failed, load, saveConsent }
}
