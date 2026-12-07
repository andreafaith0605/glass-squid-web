<script setup lang="ts">
import { ref } from 'vue'
import { UiIcon as Icon } from '#components'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/dashboard', label: 'Dashboard' },
  { path: '/transactions', label: 'Transactions' },
  { path: '/budget', label: 'Budget' },
  { path: '/fines', label: 'Fines' },
  { path: '/reports', label: 'Reports' },
]

const isMobileMenuOpen = ref(false)

function toggleMobileMenu() {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

function closeMobileMenu() {
  isMobileMenuOpen.value = false
}

function navigateTo(path: string) {
  router.push(path)
  closeMobileMenu()
}
</script>

<template>
  <header class="navbar" role="banner">
    <div class="navbar-container container">
      <!-- Logo/Brand -->
      <nuxt-link to="/" class="navbar-brand" aria-label="Glass Squid Home">
        <Icon name="squid" size="32" class="navbar-icon" />
        <span class="navbar-title">Glass Squid</span>
      </nuxt-link>

      <!-- Desktop Navigation -->
      <nav class="navbar-nav desktop-nav" aria-label="Main navigation">
        <ul class="navbar-list">
          <li v-for="link in navLinks" :key="link.path">
            <nuxt-link
              :to="link.path"
              class="navbar-link"
              :class="{ active: route.path === link.path || (link.path !== '/' && route.path.startsWith(link.path)) }"
            >
              {{ link.label }}
            </nuxt-link>
          </li>
        </ul>
      </nav>

      <!-- Mobile Menu Button -->
      <button
        class="navbar-toggle"
        @click="toggleMobileMenu"
        :aria-expanded="isMobileMenuOpen"
        :aria-controls="'mobile-menu'"
        aria-label="Toggle navigation menu"
      >
        <Icon v-if="!isMobileMenuOpen" name="menu" size="24" />
        <Icon v-else name="x" size="24" />
      </button>
    </div>

    <!-- Mobile Navigation -->
    <nav id="mobile-menu" class="navbar-mobile" :class="{ open: isMobileMenuOpen }" aria-label="Mobile navigation">
      <ul class="navbar-list">
        <li v-for="link in navLinks" :key="link.path">
          <nuxt-link
            :to="link.path"
            class="navbar-link"
            :class="{ active: route.path === link.path || (link.path !== '/' && route.path.startsWith(link.path)) }"
            @click="closeMobileMenu"
          >
            {{ link.label }}
          </nuxt-link>
        </li>
      </ul>
    </nav>
  </header>
</template>

<style scoped>
.navbar {
  position: sticky;
  top: 0;
  z-index: var(--z-sticky);
  background: var(--color-bg-primary);
  border-bottom: 1px solid var(--color-border);
  box-shadow: var(--shadow-sm);
}

.navbar-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 64px;
}

.navbar-brand {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  text-decoration: none;
  color: var(--color-text-primary);
}

.navbar-brand:hover {
  text-decoration: none;
  color: var(--color-primary-600);
}

.navbar-icon {
  color: var(--color-primary-600);
  flex-shrink: 0;
}

.navbar-title {
  font-size: var(--text-xl);
  font-weight: var(--font-bold);
  color: var(--color-text-primary);
}

.navbar-nav {
  flex: 1;
  display: flex;
  justify-content: center;
}

.navbar-list {
  display: flex;
  align-items: center;
  gap: var(--space-1);
  list-style: none;
  margin: 0;
  padding: 0;
}

.navbar-link {
  display: block;
  padding: var(--space-2) var(--space-3);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--color-text-secondary);
  text-decoration: none;
  border-radius: var(--radius-md);
  transition: all var(--transition-fast);
}

.navbar-link:hover {
  color: var(--color-primary-600);
  background: var(--color-primary-50);
  text-decoration: none;
}

.navbar-link.active {
  color: var(--color-primary-700);
  background: var(--color-primary-50);
}

.navbar-toggle {
  display: none;
  padding: var(--space-2);
  background: none;
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  color: var(--color-text-secondary);
}

.navbar-toggle:hover {
  background: var(--color-bg-secondary);
  color: var(--color-text-primary);
}

.navbar-mobile {
  display: none;
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: var(--color-bg-primary);
  border-bottom: 1px solid var(--color-border);
  box-shadow: var(--shadow-lg);
  padding: var(--space-4);
  animation: slideDown var(--transition-normal) ease-out;
}

.navbar-mobile.open {
  display: block;
}

.navbar-mobile .navbar-list {
  flex-direction: column;
  width: 100%;
}

.navbar-mobile .navbar-link {
  width: 100%;
  text-align: center;
  padding: var(--space-3) var(--space-4);
}

/* Mobile styles */
@media (max-width: 768px) {
  .navbar-toggle {
    display: flex;
  }

  .desktop-nav {
    display: none;
  }
}
</style>