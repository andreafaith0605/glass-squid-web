// Test setup file
import { beforeEach, vi } from 'vitest'

// Mock localStorage
const localStorageMock = {
  getItem: vi.fn(),
  setItem: vi.fn(),
  removeItem: vi.fn(),
  clear: vi.fn(),
}

// Use existing jsdom window and set localStorage on it
Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
  writable: true,
  configurable: true,
})

// Also expose on globalThis for test access
Object.defineProperty(globalThis, 'localStorage', {
  value: localStorageMock,
  writable: true,
  configurable: true,
})

// Also expose on global (Node.js global)
Object.defineProperty(global, 'localStorage', {
  value: localStorageMock,
  writable: true,
  configurable: true,
})

// Mock matchMedia
Object.defineProperty(window, 'matchMedia', {
  value: vi.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
  writable: true,
  configurable: true,
})

// Mock IntersectionObserver
class MockIntersectionObserver {
  observe = vi.fn()
  unobserve = vi.fn()
  disconnect = vi.fn()
}

Object.defineProperty(window, 'IntersectionObserver', {
  value: MockIntersectionObserver,
  writable: true,
  configurable: true,
})

// Mock import.meta
Object.defineProperty(globalThis, 'import', {
  value: {
    meta: {
      server: false,
      client: true,
    },
  },
  writable: true,
  configurable: true,
})

// Mock useRuntimeConfig globally
vi.mock('#app', () => ({
  useRuntimeConfig: () => ({
    public: {
      appUrl: 'http://localhost:3000',
      contactEmail: 'compliance@glass-squid.example',
      effectiveDate: 'December 4, 2026',
    },
  }),
  useRoute: () => ({ path: '/' }),
  useRouter: () => ({ push: vi.fn() }),
}))

// Mock Nuxt components
vi.mock('#components', () => ({
  default: {
    Icon: {
      name: 'Icon',
      template: '<span class="icon" data-name=":name" />',
      props: ['name', 'size'],
    },
    Button: {
      name: 'Button',
      template: '<button class="btn" @click="$emit(\'click\')"><slot /></button>',
      props: ['variant', 'size', 'disabled', 'loading', 'type', 'href'],
      emits: ['click'],
    },
    Navbar: {
      name: 'Navbar',
      template: '<nav class="navbar-mock">Navbar</nav>',
    },
    Footer: {
      name: 'Footer',
      template: '<footer class="footer-mock">Footer</footer>',
      emits: ['open-cookie-manager'],
    },
  },
}))

// Mock composables
vi.mock('#imports', () => ({
  useCookieConsent: () => ({
    consent: {
      necessary: true,
      analytics: false,
      marketing: false,
      functional: false,
    },
    showManager: false,
    openManager: vi.fn(),
    closeManager: vi.fn(),
    acceptAll: vi.fn(),
    rejectAll: vi.fn(),
    saveConsent: vi.fn(),
  }),
}))

// Reset mocks before each test
beforeEach(() => {
  localStorageMock.getItem.mockReset()
  localStorageMock.setItem.mockReset()
  localStorageMock.removeItem.mockReset()
  localStorageMock.clear.mockReset()
})