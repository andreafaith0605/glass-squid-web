/* Glass Squid - Design System Composable */
/* Provides typed access to design tokens */

import { computed } from 'vue'

export interface DesignTokens {
  colors: {
    primary: Record<string, string>
    secondary: Record<string, string>
    neutral: Record<string, string>
    success: string
    warning: string
    error: string
    info: string
  }
  spacing: Record<string, string>
  typography: {
    fontFamilies: { sans: string; mono: string }
    fontSizes: Record<string, string>
    fontWeights: Record<string, number>
    lineHeights: Record<string, number>
  }
  borderRadius: Record<string, string>
  shadows: Record<string, string>
  transitions: Record<string, string>
  zIndex: Record<string, number>
  breakpoints: Record<string, string>
}

export function useDesignSystem() {
  // In a real app, these could be injected via provide/inject
  // For now, we return the token values as computed refs
  // The actual values come from CSS custom properties

  const tokens = computed<DesignTokens>(() => ({
    colors: {
      primary: {
        50: '#f0fdfa',
        100: '#ccfbf1',
        200: '#99f6e4',
        300: '#5eead4',
        400: '#2dd4bf',
        500: '#14b8a6',
        600: '#0d9488',
        700: '#0f766e',
        800: '#115e59',
        900: '#134e4a',
        950: '#042f2e',
      },
      secondary: {
        50: '#fdf8f3',
        100: '#faefdf',
        200: '#f5dcc0',
        300: '#ecc48c',
        400: '#e1a555',
        500: '#d98c2c',
        600: '#c27120',
        700: '#9e581e',
        800: '#7f461f',
        900: '#673b1f',
        950: '#371d0d',
      },
      neutral: {
        50: '#f8fafc',
        100: '#f1f5f9',
        200: '#e2e8f0',
        300: '#cbd5e1',
        400: '#94a3b8',
        500: '#64748b',
        600: '#475569',
        700: '#334155',
        800: '#1e293b',
        900: '#0f172a',
        950: '#020617',
      },
      success: '#059669',
      warning: '#d97706',
      error: '#dc2626',
      info: '#0284c7',
    },
    spacing: {
      0: '0',
      1: '0.25rem',
      2: '0.5rem',
      3: '0.75rem',
      4: '1rem',
      5: '1.25rem',
      6: '1.5rem',
      8: '2rem',
      10: '2.5rem',
      12: '3rem',
      16: '4rem',
      20: '5rem',
      24: '6rem',
    },
    typography: {
      fontFamilies: {
        sans: 'Inter, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif',
        mono: 'JetBrains Mono, Fira Code, Consolas, monospace',
      },
      fontSizes: {
        xs: '0.75rem',
        sm: '0.875rem',
        base: '1rem',
        lg: '1.125rem',
        xl: '1.25rem',
        '2xl': '1.5rem',
        '3xl': '1.875rem',
        '4xl': '2.25rem',
        '5xl': '3rem',
        '6xl': '3.75rem',
      },
      fontWeights: {
        normal: 400,
        medium: 500,
        semibold: 600,
        bold: 700,
      },
      lineHeights: {
        tight: 1.25,
        snug: 1.375,
        normal: 1.5,
        relaxed: 1.625,
      },
    },
    borderRadius: {
      none: '0',
      sm: '0.25rem',
      md: '0.375rem',
      lg: '0.5rem',
      xl: '0.75rem',
      '2xl': '1rem',
      full: '9999px',
    },
    shadows: {
      sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
      md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
      lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
      xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
    },
    transitions: {
      fast: '150ms ease',
      normal: '250ms ease',
      slow: '350ms ease',
    },
    zIndex: {
      dropdown: 100,
      sticky: 200,
      fixed: 300,
      modalBackdrop: 400,
      modal: 500,
      popover: 600,
      tooltip: 700,
    },
    breakpoints: {
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
    },
  }))

  // Helper to get CSS custom property value
  function getCssVar(name: string, fallback = ''): string {
    if (import.meta.server) return fallback
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback
  }

  // Helper to set CSS custom property
  function setCssVar(name: string, value: string): void {
    if (import.meta.server) return
    document.documentElement.style.setProperty(name, value)
  }

  return {
    tokens,
    getCssVar,
    setCssVar,
  }
}

// Color mode management
export function useColorMode() {
  const colorMode = ref<'light' | 'dark' | 'system'>('system')
  const resolvedMode = computed<'light' | 'dark'>(() => {
    if (colorMode.value === 'system') {
      if (import.meta.server) return 'light'
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
    }
    return colorMode.value
  })

  function setColorMode(mode: 'light' | 'dark' | 'system') {
    colorMode.value = mode
    if (import.meta.client) {
      localStorage.setItem('gs_color_mode', mode)
      applyColorMode()
    }
  }

  function applyColorMode() {
    if (import.meta.server) return
    const root = document.documentElement
    root.classList.remove('light', 'dark')
    root.classList.add(resolvedMode.value)
  }

  // Initialize on client
  if (import.meta.client) {
    const stored = localStorage.getItem('gs_color_mode') as 'light' | 'dark' | 'system' | null
    if (stored) colorMode.value = stored
    applyColorMode()

    // Listen for system changes
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    mediaQuery.addEventListener('change', applyColorMode)
  }

  return {
    colorMode: readonly(colorMode),
    resolvedMode: readonly(resolvedMode),
    setColorMode,
  }
}