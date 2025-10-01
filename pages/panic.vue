<template>
  <div class="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-amber-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-700 py-8 transition-colors duration-300">
    <main id="main-content" tabindex="-1">
      <div class="max-w-2xl mx-auto px-4">
        <!-- Emergency Header -->
        <div class="text-center mb-8">
          <Icon name="ph:warning-fill" class="text-6xl text-red-500 dark:text-red-400 mx-auto mb-4 animate-pulse" />
          <h1 class="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            {{ $t('panic.title') }}
          </h1>
          <p class="text-lg text-gray-700 dark:text-slate-300">
            {{ $t('panic.subtitle') }}
          </p>
        </div>

        <!-- Primary Actions -->
        <section class="space-y-4 mb-8">
          <!-- Start Breathing -->
          <button
            @click="startBreathing"
            class="w-full bg-sky-600 hover:bg-sky-700 active:bg-sky-800 text-white font-semibold text-xl py-6 px-6 rounded-2xl shadow-lg transition-colors min-h-[88px] flex items-center justify-center gap-3"
          >
            <Icon name="ph:wind" class="text-3xl" />
            <span>{{ $t('panic.actions.startBreathing') }}</span>
          </button>

          <!-- Emergency Contact -->
          <a
            v-if="emergencyContact"
            :href="`tel:${emergencyContact}`"
            class="w-full bg-green-600 hover:bg-green-700 active:bg-green-800 text-white font-semibold text-xl py-6 px-6 rounded-2xl shadow-lg transition-colors min-h-[88px] flex items-center justify-center gap-3"
          >
            <Icon name="ph:phone-fill" class="text-3xl" />
            <span>{{ $t('panic.actions.callEmergency') }}</span>
          </a>

          <!-- Set Emergency Contact -->
          <button
            v-else
            @click="showContactDialog = true"
            class="w-full bg-gray-600 hover:bg-gray-700 active:bg-gray-800 text-white font-semibold text-lg py-4 px-6 rounded-2xl shadow-lg transition-colors min-h-[66px] flex items-center justify-center gap-3"
          >
            <Icon name="ph:user-plus" class="text-2xl" />
            <span>{{ $t('panic.actions.setContact') }}</span>
          </button>

          <!-- I'm OK Check-in -->
          <button
            @click="markAsOk"
            class="w-full bg-purple-600 hover:bg-purple-700 active:bg-purple-800 text-white font-semibold text-lg py-4 px-6 rounded-2xl shadow-lg transition-colors min-h-[66px] flex items-center justify-center gap-3"
          >
            <Icon name="ph:check-circle-fill" class="text-2xl" />
            <span>{{ $t('panic.actions.imOk') }}</span>
          </button>
        </section>

        <!-- Quick Grounding -->
        <section class="border border-gray-200 dark:border-slate-600 bg-white/60 dark:bg-slate-800/60 p-6 rounded-2xl mb-8">
          <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <Icon name="ph:hand-palm" class="text-2xl text-emerald-500" />
            {{ $t('panic.grounding.title') }}
          </h2>
          <p class="text-gray-700 dark:text-slate-300 mb-4">
            {{ $t('panic.grounding.instruction') }}
          </p>
          <div class="space-y-2 text-sm">
            <div class="flex items-start gap-2">
              <span class="font-bold text-sky-600 dark:text-sky-400">5</span>
              <span class="text-gray-700 dark:text-slate-300">{{ $t('panic.grounding.five') }}</span>
            </div>
            <div class="flex items-start gap-2">
              <span class="font-bold text-sky-600 dark:text-sky-400">4</span>
              <span class="text-gray-700 dark:text-slate-300">{{ $t('panic.grounding.four') }}</span>
            </div>
            <div class="flex items-start gap-2">
              <span class="font-bold text-sky-600 dark:text-sky-400">3</span>
              <span class="text-gray-700 dark:text-slate-300">{{ $t('panic.grounding.three') }}</span>
            </div>
            <div class="flex items-start gap-2">
              <span class="font-bold text-sky-600 dark:text-sky-400">2</span>
              <span class="text-gray-700 dark:text-slate-300">{{ $t('panic.grounding.two') }}</span>
            </div>
            <div class="flex items-start gap-2">
              <span class="font-bold text-sky-600 dark:text-sky-400">1</span>
              <span class="text-gray-700 dark:text-slate-300">{{ $t('panic.grounding.one') }}</span>
            </div>
          </div>
        </section>

        <!-- Reassurance -->
        <section class="border border-indigo-200 dark:border-indigo-600 bg-indigo-50 dark:bg-indigo-900/20 p-6 rounded-2xl">
          <h2 class="text-lg font-semibold text-gray-900 dark:text-white mb-3">
            {{ $t('panic.reassurance.title') }}
          </h2>
          <ul class="space-y-2 text-sm text-gray-700 dark:text-slate-300">
            <li class="flex items-start gap-2">
              <Icon name="ph:check" class="text-green-500 mt-0.5 flex-shrink-0" />
              <span>{{ $t('panic.reassurance.safe') }}</span>
            </li>
            <li class="flex items-start gap-2">
              <Icon name="ph:check" class="text-green-500 mt-0.5 flex-shrink-0" />
              <span>{{ $t('panic.reassurance.temporary') }}</span>
            </li>
            <li class="flex items-start gap-2">
              <Icon name="ph:check" class="text-green-500 mt-0.5 flex-shrink-0" />
              <span>{{ $t('panic.reassurance.control') }}</span>
            </li>
          </ul>
        </section>

        <!-- Emergency Contact Dialog -->
        <div
          v-if="showContactDialog"
          class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          @click.self="showContactDialog = false"
        >
          <div class="bg-white dark:bg-slate-800 rounded-2xl p-6 max-w-md w-full">
            <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              {{ $t('panic.contactDialog.title') }}
            </h3>
            <input
              v-model="contactInput"
              type="tel"
              :placeholder="$t('panic.contactDialog.placeholder')"
              class="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white mb-4"
            />
            <div class="flex gap-3">
              <button
                @click="showContactDialog = false"
                class="flex-1 px-4 py-3 rounded-lg bg-gray-200 dark:bg-slate-700 text-gray-900 dark:text-white font-semibold"
              >
                {{ $t('panic.contactDialog.cancel') }}
              </button>
              <button
                @click="saveContact"
                class="flex-1 px-4 py-3 rounded-lg bg-sky-600 text-white font-semibold"
              >
                {{ $t('panic.contactDialog.save') }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
const { t } = useI18n()
const router = useRouter()
const localePath = useLocalePath()

// SEO Meta
useSocialMeta({
  title: t('meta.panic.title'),
  description: t('meta.panic.description'),
  type: 'website',
  url: 'https://anxietyaidtools.com/panic'
})

// Emergency contact management
const emergencyContact = ref<string | null>(null)
const showContactDialog = ref(false)
const contactInput = ref('')

// Load emergency contact from localStorage
onMounted(() => {
  if (typeof window !== 'undefined') {
    emergencyContact.value = localStorage.getItem('emergencyContact')
  }
})

const saveContact = () => {
  if (contactInput.value.trim()) {
    emergencyContact.value = contactInput.value.trim()
    if (typeof window !== 'undefined') {
      localStorage.setItem('emergencyContact', emergencyContact.value)
    }
    showContactDialog.value = false
    contactInput.value = ''
  }
}

const startBreathing = () => {
  router.push(localePath('/guided-breathing'))
}

const markAsOk = () => {
  // Vibrate if supported
  if (typeof window !== 'undefined' && 'vibrate' in navigator) {
    navigator.vibrate(200)
  }
  
  // Show confirmation (you could add a toast notification here)
  alert(t('panic.okConfirmation'))
}

// SEO
useSeoMeta({
  title: () => t('meta.panic.title'),
  description: () => t('meta.panic.description'),
  ogTitle: () => t('meta.panic.title'),
  ogDescription: () => t('meta.panic.description'),
  ogType: 'website',
  ogSiteName: 'Anxiety Aid Tools',
  twitterCard: 'summary_large_image',
})
</script>
