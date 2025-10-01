<template>
  <!-- Floating Action Button -->
  <div class="fixed bottom-6 left-1/2 -translate-x-1/2 z-50" :style="{ marginBottom: 'env(safe-area-inset-bottom)' }">
    <!-- Expanded Menu -->
    <Transition
      enter-active-class="transition-all duration-300 ease-out"
      enter-from-class="opacity-0 scale-95 translate-y-4"
      enter-to-class="opacity-100 scale-100 translate-y-0"
      leave-active-class="transition-all duration-200 ease-in"
      leave-from-class="opacity-100 scale-100 translate-y-0"
      leave-to-class="opacity-0 scale-95 translate-y-4"
    >
      <nav
        v-if="isExpanded"
        class="mb-4 bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-slate-700 p-3 backdrop-blur-xl bg-opacity-95 dark:bg-opacity-95"
        @click.stop
      >
        <ul class="grid grid-cols-2 gap-2 min-w-[280px]">
          <li>
            <NuxtLink 
              :to="localePath('/panic')" 
              class="menu-btn"
              :aria-label="$t('navigation.panic')"
              @click="isExpanded = false"
            >
              <Icon name="ph:warning-fill" class="text-2xl mb-1 text-red-500 dark:text-red-400" />
              <span class="text-xs font-medium">{{ $t('navigation.panic') }}</span>
            </NuxtLink>
          </li>
          <li>
            <NuxtLink 
              :to="localePath('/breathing')" 
              class="menu-btn"
              :aria-label="$t('navigation.breathing')"
              @click="isExpanded = false"
            >
              <Icon name="ph:wind" class="text-2xl mb-1 text-cyan-500 dark:text-cyan-400" />
              <span class="text-xs font-medium">{{ $t('navigation.breathing') }}</span>
            </NuxtLink>
          </li>
          <li>
            <NuxtLink 
              :to="localePath('/grounding')" 
              class="menu-btn"
              :aria-label="$t('navigation.grounding')"
              @click="isExpanded = false"
            >
              <Icon name="ph:hand-palm" class="text-2xl mb-1 text-green-500 dark:text-green-400" />
              <span class="text-xs font-medium">{{ $t('navigation.grounding') }}</span>
            </NuxtLink>
          </li>
          <li>
            <NuxtLink 
              :to="localePath('/journal')" 
              class="menu-btn"
              :aria-label="$t('navigation.journal')"
              @click="isExpanded = false"
            >
              <Icon name="ph:notebook" class="text-2xl mb-1 text-purple-500 dark:text-purple-400" />
              <span class="text-xs font-medium">{{ $t('navigation.journal') }}</span>
            </NuxtLink>
          </li>
        </ul>
      </nav>
    </Transition>

    <!-- Main FAB Button -->
    <button
      @click="toggleMenu"
      class="fab-button"
      :class="{ 'fab-expanded': isExpanded }"
      :aria-label="isExpanded ? 'Close menu' : 'Open quick tools menu'"
      :aria-expanded="isExpanded"
    >
      <Transition
        mode="out-in"
        enter-active-class="transition-all duration-200"
        enter-from-class="opacity-0 rotate-90 scale-50"
        enter-to-class="opacity-100 rotate-0 scale-100"
        leave-active-class="transition-all duration-200"
        leave-from-class="opacity-100 rotate-0 scale-100"
        leave-to-class="opacity-0 -rotate-90 scale-50"
      >
        <Icon 
          v-if="!isExpanded" 
          name="ph:plus-circle-fill" 
          class="text-3xl"
          key="plus"
        />
        <Icon 
          v-else 
          name="ph:x-circle-fill" 
          class="text-3xl"
          key="close"
        />
      </Transition>
    </button>

    <!-- Backdrop -->
    <Transition
      enter-active-class="transition-opacity duration-200"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-opacity duration-200"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="isExpanded"
        class="fixed inset-0 bg-black/20 backdrop-blur-sm -z-10"
        @click="isExpanded = false"
      />
    </Transition>
  </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()
const { t } = useI18n()
const isExpanded = ref(false)

const toggleMenu = () => {
  isExpanded.value = !isExpanded.value
}

// Close menu on route change
const route = useRoute()
watch(() => route.path, () => {
  isExpanded.value = false
})

// Close on escape key
onMounted(() => {
  const handleEscape = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && isExpanded.value) {
      isExpanded.value = false
    }
  }
  window.addEventListener('keydown', handleEscape)
  onUnmounted(() => window.removeEventListener('keydown', handleEscape))
})
</script>

<style scoped>
.fab-button {
  @apply w-16 h-16 rounded-full bg-gradient-to-br from-sky-500 to-blue-600 dark:from-sky-600 dark:to-blue-700 text-white shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 focus:outline-none focus:ring-4 focus:ring-sky-400/50 dark:focus:ring-sky-500/50;
}

.fab-button.fab-expanded {
  @apply bg-gradient-to-br from-red-500 to-pink-600 dark:from-red-600 dark:to-pink-700;
}

.menu-btn {
  @apply flex flex-col items-center justify-center text-center py-4 px-3 rounded-xl bg-gray-50 dark:bg-slate-700/50 hover:bg-gray-100 dark:hover:bg-slate-700 active:bg-gray-200 dark:active:bg-slate-600 transition-all duration-200 min-h-[80px];
}

.menu-btn.router-link-active {
  @apply bg-sky-50 dark:bg-sky-900/30 ring-2 ring-sky-500 dark:ring-sky-400;
}

.menu-btn span {
  @apply text-gray-700 dark:text-slate-200;
  transition: color 0.2s;
}

.menu-btn:hover span {
  @apply text-gray-900 dark:text-white;
}

.menu-btn.router-link-active span {
  @apply text-sky-700 dark:text-sky-300 font-semibold;
}
</style>
