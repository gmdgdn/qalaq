<template>
  <div class="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-fuchsia-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-700 py-8 transition-colors duration-300">
    <main id="main-content" tabindex="-1">
      <div class="max-w-4xl mx-auto px-4">
        <Breadcrumb duration="5-10 min" />

        <!-- Header -->
        <div class="text-center mb-8">
          <Icon name="ph:notebook" class="text-5xl text-purple-600 dark:text-purple-400 mx-auto mb-3" />
          <h1 class="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            {{ $t('journal.title') }}
          </h1>
          <p class="text-gray-700 dark:text-slate-300">
            {{ $t('journal.subtitle') }}
          </p>
        </div>

        <!-- New Entry Form -->
        <section class="border border-gray-200 dark:border-slate-600 bg-white/60 dark:bg-slate-800/60 p-6 rounded-2xl mb-8">
          <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            {{ $t('journal.newEntry.title') }}
          </h2>
          
          <!-- Thought Input -->
          <div class="mb-4">
            <label class="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-2">
              {{ $t('journal.newEntry.thoughtLabel') }}
            </label>
            <textarea
              v-model="currentThought"
              :placeholder="$t('journal.newEntry.thoughtPlaceholder')"
              class="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white min-h-[120px]"
            ></textarea>
          </div>

          <!-- Thought Pattern Selection -->
          <div class="mb-4">
            <label class="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-2">
              {{ $t('journal.newEntry.patternLabel') }}
            </label>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
              <button
                v-for="pattern in thoughtPatterns"
                :key="pattern"
                @click="currentPattern = pattern"
                :class="[
                  'px-4 py-3 rounded-lg border-2 text-left transition-colors',
                  currentPattern === pattern
                    ? 'border-purple-600 bg-purple-50 dark:bg-purple-900/20'
                    : 'border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700'
                ]"
              >
                <div class="font-semibold text-gray-900 dark:text-white text-sm">
                  {{ $t(`journal.patterns.${pattern}.name`) }}
                </div>
                <div class="text-xs text-gray-600 dark:text-slate-400 mt-1">
                  {{ $t(`journal.patterns.${pattern}.description`) }}
                </div>
              </button>
            </div>
          </div>

          <!-- Reframe Input -->
          <div class="mb-4">
            <label class="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-2">
              {{ $t('journal.newEntry.reframeLabel') }}
            </label>
            <textarea
              v-model="currentReframe"
              :placeholder="$t('journal.newEntry.reframePlaceholder')"
              class="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white min-h-[100px]"
            ></textarea>
          </div>

          <!-- Save Button -->
          <button
            @click="saveEntry"
            :disabled="!currentThought.trim()"
            class="w-full bg-purple-600 hover:bg-purple-700 active:bg-purple-800 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg transition-colors"
          >
            {{ $t('journal.newEntry.save') }}
          </button>
        </section>

        <!-- Entries List -->
        <section class="space-y-4">
          <div class="flex items-center justify-between mb-4">
            <h2 class="text-2xl font-semibold text-gray-900 dark:text-white">
              {{ $t('journal.entries.title') }}
            </h2>
            <button
              v-if="entries.length > 0"
              @click="exportEntries"
              class="px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white rounded-lg text-sm font-medium flex items-center gap-2"
            >
              <Icon name="ph:download" />
              {{ $t('journal.entries.export') }}
            </button>
          </div>

          <div v-if="entries.length === 0" class="text-center py-12 text-gray-500 dark:text-slate-400">
            <Icon name="ph:notebook" class="text-5xl mx-auto mb-3 opacity-50" />
            <p>{{ $t('journal.entries.empty') }}</p>
          </div>

          <div
            v-for="(entry, index) in sortedEntries"
            :key="entry.id"
            class="border border-gray-200 dark:border-slate-600 bg-white/60 dark:bg-slate-800/60 p-5 rounded-xl"
          >
            <div class="flex items-start justify-between mb-3">
              <div class="flex-1">
                <div class="text-xs text-gray-500 dark:text-slate-400 mb-1">
                  {{ formatDate(entry.timestamp) }}
                </div>
                <div
                  v-if="entry.pattern"
                  class="inline-block px-2 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 text-xs rounded-full"
                >
                  {{ $t(`journal.patterns.${entry.pattern}.name`) }}
                </div>
              </div>
              <button
                @click="deleteEntry(entry.id)"
                class="text-red-500 hover:text-red-700 p-2"
                :aria-label="$t('journal.entries.delete')"
              >
                <Icon name="ph:trash" class="text-xl" />
              </button>
            </div>

            <div class="mb-3">
              <div class="text-sm font-medium text-gray-700 dark:text-slate-300 mb-1">
                {{ $t('journal.entries.thought') }}
              </div>
              <p class="text-gray-900 dark:text-white">{{ entry.thought }}</p>
            </div>

            <div v-if="entry.reframe" class="border-l-4 border-green-500 pl-3">
              <div class="text-sm font-medium text-gray-700 dark:text-slate-300 mb-1">
                {{ $t('journal.entries.reframe') }}
              </div>
              <p class="text-gray-900 dark:text-white">{{ entry.reframe }}</p>
            </div>
          </div>
        </section>

        <!-- Educational Content -->
        <section class="mt-8 border border-indigo-200 dark:border-indigo-600 bg-indigo-50 dark:bg-indigo-900/20 p-6 rounded-2xl">
          <h2 class="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
            <Icon name="ph:lightbulb" class="text-xl text-indigo-600 dark:text-indigo-400" />
            {{ $t('journal.education.title') }}
          </h2>
          <p class="text-sm text-gray-700 dark:text-slate-300 mb-3">
            {{ $t('journal.education.description') }}
          </p>
          <ul class="space-y-2 text-sm text-gray-700 dark:text-slate-300">
            <li class="flex items-start gap-2">
              <Icon name="ph:check" class="text-green-500 mt-0.5 flex-shrink-0" />
              <span>{{ $t('journal.education.benefits.0') }}</span>
            </li>
            <li class="flex items-start gap-2">
              <Icon name="ph:check" class="text-green-500 mt-0.5 flex-shrink-0" />
              <span>{{ $t('journal.education.benefits.1') }}</span>
            </li>
            <li class="flex items-start gap-2">
              <Icon name="ph:check" class="text-green-500 mt-0.5 flex-shrink-0" />
              <span>{{ $t('journal.education.benefits.2') }}</span>
            </li>
          </ul>
        </section>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
const { t } = useI18n()

// SEO Meta
useSocialMeta({
  title: t('meta.journal.title'),
  description: t('meta.journal.description'),
  type: 'website',
  url: 'https://anxietyaidtools.com/journal'
})

interface JournalEntry {
  id: string
  timestamp: number
  thought: string
  pattern?: string
  reframe?: string
}

// State
const currentThought = ref('')
const currentPattern = ref<string | null>(null)
const currentReframe = ref('')
const entries = ref<JournalEntry[]>([])

const thoughtPatterns = ['catastrophizing', 'mindReading', 'allOrNothing']

// Load entries from localStorage
onMounted(() => {
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem('journalEntries')
    if (stored) {
      try {
        entries.value = JSON.parse(stored)
      } catch (e) {
        console.error('Failed to load journal entries:', e)
      }
    }
  }
})

// Computed
const sortedEntries = computed(() => {
  return [...entries.value].sort((a, b) => b.timestamp - a.timestamp)
})

// Methods
const saveEntry = () => {
  if (!currentThought.value.trim()) return

  const newEntry: JournalEntry = {
    id: Date.now().toString(),
    timestamp: Date.now(),
    thought: currentThought.value.trim(),
    pattern: currentPattern.value || undefined,
    reframe: currentReframe.value.trim() || undefined
  }

  entries.value.push(newEntry)
  
  if (typeof window !== 'undefined') {
    localStorage.setItem('journalEntries', JSON.stringify(entries.value))
  }

  // Reset form
  currentThought.value = ''
  currentPattern.value = null
  currentReframe.value = ''

  // Vibrate feedback
  if (typeof window !== 'undefined' && 'vibrate' in navigator) {
    navigator.vibrate(100)
  }
}

const deleteEntry = (id: string) => {
  if (confirm(t('journal.entries.confirmDelete'))) {
    entries.value = entries.value.filter(e => e.id !== id)
    if (typeof window !== 'undefined') {
      localStorage.setItem('journalEntries', JSON.stringify(entries.value))
    }
  }
}

const exportEntries = () => {
  const data = JSON.stringify(entries.value, null, 2)
  const blob = new Blob([data], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `anxiety-journal-${new Date().toISOString().split('T')[0]}.json`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

const formatDate = (timestamp: number) => {
  const date = new Date(timestamp)
  return new Intl.DateTimeFormat(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(date)
}

// SEO
useSeoMeta({
  title: () => t('meta.journal.title'),
  description: () => t('meta.journal.description'),
  ogTitle: () => t('meta.journal.title'),
  ogDescription: () => t('meta.journal.description'),
  ogType: 'website',
  ogSiteName: 'Anxiety Aid Tools',
  twitterCard: 'summary_large_image',
})
</script>
