// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },

  // Global CSS
  css: ['~/assets/css/main.css'],

  // App configuration
  app: {
    head: {
      title: 'Hayag - Transparent Expense Tracking for Student Organizations',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Explore student organization finances, privacy and data deletion with Hayag.' },
        { name: 'theme-color', content: '#0d9488' },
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
    preset: process.env.NITRO_PRESET || 'vercel',
    minify: true,
  },

  // Runtime config
  runtimeConfig: {
    glassSquidApiBase: process.env.GLASS_SQUID_API_BASE || 'http://localhost:5000',
    glassSquidApiProxyKey: process.env.GLASS_SQUID_API_PROXY_KEY,
    glassSquidWebProxyKey: process.env.GLASS_SQUID_WEB_PROXY_KEY,
    public: {
      appName: 'Hayag',
      appUrl: process.env.APP_URL || 'https://hayag-vsudcst.vercel.app',
      contactEmail: process.env.CONTACT_EMAIL?.trim() || 'glasssquid.team@gmail.com',
      effectiveDate: 'December 4, 2026',
    },
  },

  // Route rules for prerendering legal pages
  routeRules: {
    '/legal/**': { prerender: true },
    '/': { prerender: true },
  },
})
