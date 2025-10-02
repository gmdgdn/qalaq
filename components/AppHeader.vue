<template>
  <a 
    href="#main-content" 
    class="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:bg-blue-600 focus:text-white focus:rounded"
    @click="skipToMain"
  >
    {{ $t('navigation.skipToMain') }}
  </a>
  <header class="modern-header">
    <div class="header-container">
      <NuxtLink :to="localePath('/')" class="logo-section">
        <div class="logo-icon">
          <img src="/2l2-icon.png" alt="2L2 Logo" class="w-10 h-10 object-contain" />
        </div>
        <div class="logo-text">
          <p class="logo-title">2L2 - قلق</p>
          <div class="logo-subtitle">{{ $t('header.subtitle') }}</div>
        </div>
      </NuxtLink>
      
      <div class="header-actions">
        <nav class="desktop-nav" role="navigation" :aria-label="$t('navigation.primaryMenu')">
          <NuxtLink :to="localePath('/') + '#techniques'" class="nav-link">{{ $t('navigation.techniques') }}</NuxtLink>
          <NuxtLink :to="localePath('/') + '#about'" class="nav-link">{{ $t('navigation.about') }}</NuxtLink>
          <NuxtLink :to="localePath('/') + '#resources'" class="nav-link">{{ $t('navigation.resources') }}</NuxtLink>
        </nav>
        
        <DarkModeToggle class="hidden md:flex" />
        <LanguageSwitcher class="hidden md:flex" />
        
        <button 
          class="mobile-menu-btn" 
          @click="mobileMenuOpen = !mobileMenuOpen"
          :aria-expanded="mobileMenuOpen"
          aria-controls="mobile-menu"
          :aria-label="mobileMenuOpen ? $t('navigation.closeMobileMenu') : $t('navigation.openMobileMenu')"
        >
          <Icon :name="mobileMenuOpen ? 'ph:x' : 'ph:list'" class="text-2xl" />
        </button>
      </div>
    </div>
    
    <Transition name="mobile-menu">
      <div v-if="mobileMenuOpen" id="mobile-menu" class="mobile-menu">
        <nav class="mobile-nav" role="navigation" :aria-label="$t('navigation.mobileMenuLabel')">
          <NuxtLink :to="localePath('/') + '#techniques'" class="mobile-nav-link" @click="closeMobileMenu">{{ $t('navigation.techniques') }}</NuxtLink>
          <NuxtLink :to="localePath('/') + '#about'" class="mobile-nav-link" @click="closeMobileMenu">{{ $t('navigation.about') }}</NuxtLink>
          <NuxtLink :to="localePath('/') + '#resources'" class="mobile-nav-link" @click="closeMobileMenu">{{ $t('navigation.resources') }}</NuxtLink>
          <div class="mobile-controls-wrapper">
            <DarkModeToggle />
            <LanguageSwitcher />
          </div>
        </nav>
      </div>
    </Transition>
  </header>
</template>

<script setup>
const localePath = useLocalePath()
const mobileMenuOpen = ref(false)

const skipToMain = () => {
  const mainContent = document.getElementById('main-content')
  if (mainContent) {
    mainContent.focus()
    mainContent.scrollIntoView({ behavior: 'smooth' })
  }
}

const closeMobileMenu = () => {
  mobileMenuOpen.value = false
}
</script>

<style scoped>
.modern-header {
  position: sticky;
  top: 0;
  z-index: 40;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
  transition: all 0.3s ease;
  padding-top: env(safe-area-inset-top);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.02);
}

.dark .modern-header {
  background: rgba(17, 24, 39, 0.95);
  border-bottom-color: rgba(255, 255, 255, 0.1);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
}

.header-container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0.75rem 1rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.logo-section {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  text-decoration: none;
  transition: opacity 0.2s ease;
}

.logo-section:hover {
  opacity: 0.85;
}

.logo-icon {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #7c3aed;
}

.logo-text {
  display: flex;
  flex-direction: column;
}

.logo-title {
  font-size: 1.125rem;
  font-weight: 700;
  font-family: 'Alexandria', sans-serif;
  color: #111827;
  line-height: 1.2;
}

.logo-subtitle {
  font-size: 0.75rem;
  color: #6b7280;
  font-family: 'Alexandria', sans-serif;
  margin-top: 0.125rem;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.desktop-nav {
  display: none;
  align-items: center;
  gap: 2rem;
}

@media (min-width: 768px) {
  .desktop-nav {
    display: flex;
  }
}

.nav-link {
  font-size: 0.9375rem;
  font-weight: 500;
  color: #4b5563;
  text-decoration: none;
  transition: color 0.2s ease;
  font-family: 'Alexandria', sans-serif;
  position: relative;
}

.nav-link:hover {
  color: #7c3aed;
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  right: 0;
  height: 2px;
  background: #7c3aed;
  transform: scaleX(0);
  transition: transform 0.2s ease;
}

.nav-link:hover::after {
  transform: scaleX(1);
}

.mobile-menu-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.5rem;
  background: none;
  border: none;
  color: #374151;
  cursor: pointer;
  transition: color 0.2s ease;
}

@media (min-width: 768px) {
  .mobile-menu-btn {
    display: none;
  }
}

.mobile-menu-btn:hover {
  color: #7c3aed;
}

.mobile-menu {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: white;
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.05);
  z-index: 100;
}

.mobile-nav {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0.75rem 1rem env(safe-area-inset-bottom) 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.mobile-nav-link {
  padding: 0.875rem 1rem;
  font-size: 0.9375rem;
  font-weight: 500;
  color: #374151;
  text-decoration: none;
  border-radius: 12px;
  transition: all 0.2s ease;
  font-family: 'Alexandria', sans-serif;
}

.mobile-nav-link:hover {
  background: #f3f4f6;
  color: #7c3aed;
}

.mobile-controls-wrapper {
  margin-top: 0.5rem;
  padding-top: 1rem;
  border-top: 1px solid #e5e7eb;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  position: relative;
  z-index: 110;
}

.dark .mobile-controls-wrapper {
  border-top-color: rgba(255, 255, 255, 0.1);
}

/* Mobile menu transition */
.mobile-menu-enter-active,
.mobile-menu-leave-active {
  transition: all 0.3s ease;
}

.mobile-menu-enter-from {
  opacity: 0;
  transform: translateY(-10px);
}

.mobile-menu-leave-to {
  opacity: 0;
  transform: translateY(-5px);
}

/* Small devices fine-tuning */
@media (max-width: 360px) {
  .logo-icon {
    width: 40px;
    height: 40px;
  }
  .logo-title {
    font-size: 1rem;
  }
  .header-actions {
    gap: 0.75rem;
  }
}

/* RTL Support */
[dir="rtl"] .logo-section {
  flex-direction: row-reverse;
}

[dir="rtl"] .header-actions {
  flex-direction: row-reverse;
}

.dark .logo-title {
  color: #f9fafb;
}

.dark .logo-subtitle {
  color: #9ca3af;
}

.dark .nav-link {
  color: #d1d5db;
}

.dark .nav-link:hover {
  color: #a78bfa;
}

.dark .mobile-menu-btn {
  color: #d1d5db;
}

.dark .mobile-menu {
  background: #111827;
  border-bottom-color: rgba(255, 255, 255, 0.1);
}

.dark .mobile-nav-link {
  color: #d1d5db;
}

.dark .mobile-nav-link:hover {
  background: rgba(255, 255, 255, 0.05);
  color: #a78bfa;
}
</style>
