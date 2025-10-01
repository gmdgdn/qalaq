<script setup lang="ts">
import { queryContent } from '#imports'

const { locale } = useI18n()
const { t } = useI18n()

// Query articles for current locale
const { data: articles } = await useAsyncData('articles', () => 
  queryContent(`/articles/${locale.value}`)
    .sort({ date: -1 })
    .find()
)

// Filter featured articles
const featuredArticles = computed(() => 
  articles.value?.filter(a => a.featured) || []
)

const regularArticles = computed(() => 
  articles.value?.filter(a => !a.featured) || []
)

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString(locale.value === 'ar' ? 'ar' : 'en', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

const siteUrl = 'https://anxietyaidtools.com'

useSeoMeta({
  title: () => t('meta.blog.title'),
  description: () => t('meta.blog.description'),
  ogTitle: () => t('meta.blog.title'),
  ogDescription: () => t('meta.blog.description'),
  ogImage: `${siteUrl}/anxiety-og.webp`,
  ogImageWidth: '1200',
  ogImageHeight: '630',
  ogType: 'website',
  ogUrl: `${siteUrl}/blog`,
  twitterCard: 'summary_large_image',
  twitterTitle: () => t('meta.blog.title'),
  twitterDescription: () => t('meta.blog.description'),
  twitterImage: `${siteUrl}/anxiety-og.webp`,
})
</script>

<template>
  <div class="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-700 py-8 transition-colors duration-300">
    <main id="main-content" tabindex="-1">
      <div class="max-w-7xl mx-auto px-4">
        <!-- Header -->
        <div class="text-center mb-12">
          <Icon name="ph:article" class="text-6xl text-purple-600 dark:text-purple-400 mx-auto mb-4" />
          <h1 class="text-4xl font-bold text-gray-900 dark:text-white mb-3">
            {{ $t('blog.title') }}
          </h1>
          <p class="text-lg text-gray-700 dark:text-slate-300 max-w-2xl mx-auto">
            {{ $t('blog.subtitle') }}
          </p>
        </div>

        <!-- Featured Articles -->
        <section v-if="featuredArticles.length > 0" class="mb-16">
          <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            {{ $t('blog.featured') }}
          </h2>
          <div class="grid gap-8 md:grid-cols-2">
            <NuxtLink
              v-for="article in featuredArticles"
              :key="article._path"
              :to="article._path"
              class="group"
            >
              <article class="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                <div v-if="article.coverImage" class="aspect-video overflow-hidden bg-gray-200 dark:bg-slate-700">
                  <NuxtImg
                    :src="article.coverImage"
                    :alt="article.title"
                    class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div class="p-6">
                  <div class="flex items-center gap-3 mb-3 text-sm text-gray-600 dark:text-slate-400">
                    <time>{{ formatDate(article.date) }}</time>
                    <span>•</span>
                    <span>{{ article.readTime }} {{ $t('blog.minRead') }}</span>
                  </div>
                  <h3 class="text-2xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                    {{ article.title }}
                  </h3>
                  <p class="text-gray-700 dark:text-slate-300 mb-4">
                    {{ article.summary }}
                  </p>
                  <div class="flex flex-wrap gap-2">
                    <span
                      v-for="tag in article.tags"
                      :key="tag"
                      class="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 text-xs rounded-full"
                    >
                      {{ tag }}
                    </span>
                  </div>
                </div>
              </article>
            </NuxtLink>
          </div>
        </section>

        <!-- All Articles -->
        <section>
          <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            {{ $t('blog.allArticles') }}
          </h2>
          <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <NuxtLink
              v-for="article in regularArticles"
              :key="article._path"
              :to="article._path"
              class="group"
            >
              <article class="bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow hover:shadow-lg transition-shadow h-full flex flex-col">
                <div v-if="article.coverImage" class="aspect-video overflow-hidden bg-gray-200 dark:bg-slate-700">
                  <NuxtImg
                    :src="article.coverImage"
                    :alt="article.title"
                    class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                <div class="p-5 flex-1 flex flex-col">
                  <div class="flex items-center gap-2 mb-2 text-xs text-gray-600 dark:text-slate-400">
                    <time>{{ formatDate(article.date) }}</time>
                    <span>•</span>
                    <span>{{ article.readTime }} {{ $t('blog.minRead') }}</span>
                  </div>
                  <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                    {{ article.title }}
                  </h3>
                  <p class="text-sm text-gray-700 dark:text-slate-300 mb-3 flex-1">
                    {{ article.summary }}
                  </p>
                  <div class="flex flex-wrap gap-1">
                    <span
                      v-for="tag in article.tags?.slice(0, 2)"
                      :key="tag"
                      class="px-2 py-0.5 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 text-xs rounded-full"
                    >
                      {{ tag }}
                    </span>
                  </div>
                </div>
              </article>
            </NuxtLink>
          </div>
        </section>

        <!-- Empty State -->
        <div v-if="!articles || articles.length === 0" class="text-center py-16">
          <Icon name="ph:article" class="text-6xl text-gray-400 mx-auto mb-4" />
          <p class="text-gray-600 dark:text-slate-400">
            {{ $t('blog.noArticles') }}
          </p>
        </div>
      </div>
    </main>
  </div>
</template>
