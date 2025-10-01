<template>
  <div class="language-switcher" ref="dropdown">
    <button
      @click="toggleDropdown"
      class="language-button"
      :aria-expanded="isOpen"
      aria-haspopup="true"
    >
      <Icon name="ph:globe" class="globe-icon" />
      <span class="current-lang">{{ currentLocaleName }}</span>
      <Icon name="ph:caret-down" class="caret-icon" :class="{ rotated: isOpen }" />
    </button>
    
    <transition name="dropdown">
      <div v-if="isOpen" class="dropdown-menu">
        <div class="dropdown-header">{{ $t('navigation.selectLanguage') || 'اختر اللغة' }}</div>
        <div class="language-list">
          <NuxtLink
            v-for="locale in availableLocales"
            :key="locale.code"
            :to="switchLocalePath(locale.code)"
            class="language-item"
            :class="{ active: locale.code === $i18n.locale }"
            @click="closeDropdown"
          >
            <span class="lang-flag">{{ getFlag(locale.code) }}</span>
            <span class="lang-name">{{ locale.name }}</span>
            <Icon v-if="locale.code === $i18n.locale" name="ph:check" class="check-icon" />
          </NuxtLink>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
const { locales, locale } = useI18n()
const switchLocalePath = useSwitchLocalePath()

const isOpen = ref(false)
const dropdown = ref(null)

const availableLocales = computed(() => {
  return locales.value
})

const currentLocaleName = computed(() => {
  const current = locales.value.find(l => l.code === locale.value)
  return current?.name || 'العربية'
})

const toggleDropdown = () => {
  isOpen.value = !isOpen.value
}

const closeDropdown = () => {
  isOpen.value = false
}

const getFlag = (code) => {
  const flags = {
    'en': '🇬🇧',
    'ar': '🌐',
    'ar-SA': '🇸🇦',
    'ar-EG': '🇪🇬',
    'ar-SY': '🇸🇾',
    'ar-MA': '🇲🇦',
    'fr': '🇫🇷',
    'pt': '🇧🇷',
    'zh': '🇨🇳',
    'ru': '🇷🇺',
    'he': '🇮🇱'
  }
  return flags[code] || '🌐'
}

// Close dropdown when clicking outside
onMounted(() => {
  const handleClickOutside = (event) => {
    if (dropdown.value && !dropdown.value.contains(event.target)) {
      closeDropdown()
    }
  }
  document.addEventListener('click', handleClickOutside)
  onUnmounted(() => {
    document.removeEventListener('click', handleClickOutside)
  })
})
</script>

<style scoped>
.language-switcher {
  position: relative;
  z-index: 50;
}

.language-button {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.625rem 1rem;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 12px;
  color: inherit;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
}

.language-button:hover {
  background: rgba(255, 255, 255, 0.15);
  border-color: rgba(255, 255, 255, 0.3);
  transform: translateY(-1px);
}

.language-button:active {
  transform: translateY(0);
}

.globe-icon {
  font-size: 1.25rem;
}

.current-lang {
  font-family: 'Alexandria', sans-serif;
}

.caret-icon {
  font-size: 0.875rem;
  transition: transform 0.3s ease;
}

.caret-icon.rotated {
  transform: rotate(180deg);
}

.dropdown-menu {
  position: absolute;
  top: calc(100% + 0.5rem);
  left: 0;
  min-width: 220px;
  background: white;
  border-radius: 16px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1), 0 2px 8px rgba(0, 0, 0, 0.06);
  overflow: hidden;
  border: 1px solid rgba(0, 0, 0, 0.05);
}

[dir="rtl"] .dropdown-menu {
  left: auto;
  right: 0;
}

.dropdown-header {
  padding: 0.875rem 1rem;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: #6b7280;
  background: #f9fafb;
  border-bottom: 1px solid #e5e7eb;
}

.language-list {
  max-height: 400px;
  overflow-y: auto;
  padding: 0.5rem;
}

.language-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  border-radius: 10px;
  color: #374151;
  text-decoration: none;
  transition: all 0.2s ease;
  cursor: pointer;
  position: relative;
}

.language-item:hover {
  background: #f3f4f6;
}

.language-item.active {
  background: #eff6ff;
  color: #2563eb;
  font-weight: 500;
}

.lang-flag {
  font-size: 1.25rem;
  flex-shrink: 0;
}

.lang-name {
  flex: 1;
  font-size: 0.875rem;
  font-family: 'Alexandria', sans-serif;
}

.check-icon {
  font-size: 1rem;
  color: #2563eb;
  flex-shrink: 0;
}

/* Dropdown animation */
.dropdown-enter-active,
.dropdown-leave-active {
  transition: all 0.3s ease;
}

.dropdown-enter-from {
  opacity: 0;
  transform: translateY(-10px);
}

.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-5px);
}

/* Mobile responsive */
@media (max-width: 640px) {
  .dropdown-menu {
    position: fixed;
    top: auto;
    bottom: 0;
    left: 0;
    right: 0;
    min-width: 100%;
    max-width: 100%;
    border-radius: 24px 24px 0 0;
    max-height: 70vh;
  }
  
  .language-list {
    max-height: calc(70vh - 60px);
  }
}

/* Dark mode support */
@media (prefers-color-scheme: dark) {
  .dropdown-menu {
    background: #1f2937;
    border-color: rgba(255, 255, 255, 0.1);
  }
  
  .dropdown-header {
    background: #111827;
    color: #9ca3af;
    border-bottom-color: rgba(255, 255, 255, 0.1);
  }
  
  .language-item {
    color: #e5e7eb;
  }
  
  .language-item:hover {
    background: rgba(255, 255, 255, 0.05);
  }
  
  .language-item.active {
    background: rgba(37, 99, 235, 0.2);
    color: #60a5fa;
  }
}
</style>
