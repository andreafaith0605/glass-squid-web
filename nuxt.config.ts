// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },

  // Global CSS
  css: ['~/assets/css/main.css'],

  // App configuration
  app: {
    head: {
      title: 'Glass Squid - Transparent Expense Tracking for Student Organizations',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Glass Squid gives student organizations one transparent record of their funds. Officers record transactions, a different officer verifies them, and members can see the same budget and supporting receipts.' },
        { name: 'theme-color', content: '#0d9488' },
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap' },
      ],
    },
  },

  // Modules
  modules: [
    '@nuxt/devtools',
    '@nuxt/eslint',
  ],

  // Components - disable directory prefixing so ui/Icon resolves as Icon
  components: [
    { path: '~/components', prefix: '' },
  ],

  // TypeScript
  typescript: {
    strict: true,
    typeCheck: true,
  },

  // Vite configuration - disable SCSS preprocessor since we use plain CSS
  vite: {
    css: {
      preprocessorOptions: {},
    },
  },

  // Nitro (server) configuration
  nitro: {
    preset: 'vercel',
    minify: true,
  },

  // Runtime config
  runtimeConfig: {
    glassSquidApiBase: process.env.GLASS_SQUID_API_BASE || 'http://localhost:5000',
    glassSquidApiProxyKey: process.env.GLASS_SQUID_API_PROXY_KEY,
    glassSquidWebProxyKey: process.env.GLASS_SQUID_WEB_PROXY_KEY,
    public: {
      appName: 'Glass Squid',
      appUrl: process.env.APP_URL || 'http://localhost:3000',
      contactEmail: process.env.CONTACT_EMAIL || 'compliance@glass-squid.example',
      effectiveDate: 'December 4, 2026',
    },
  },

  // Route rules for prerendering legal pages
  routeRules: {
    '/legal/**': { prerender: true },
    '/': { prerender: true },
  },
})
