<script setup lang="ts">
import { queryContent } from '#imports'

const route = useRoute()
const { locale, t } = useI18n()
const localePath = useLocalePath()

// Get article
const { data: article } = await useAsyncData(`article-${route.params.slug}`, () =>
  queryContent(`/articles/${locale.value}`)
    .where({ _path: { $contains: route.params.slug as string } })
    .findOne()
)

if (!article.value) {
  throw createError({ statusCode: 404, statusMessage: 'Article not found' })
}

// Get related articles
const { data: relatedArticles } = await useAsyncData(`related-${route.params.slug}`, () =>
  queryContent(`/articles/${locale.value}`)
    .where({
      _path: { $ne: article.value?._path },
      tags: { $in: article.value?.tags || [] }
    })
    .limit(3)
    .find()
)

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString(locale.value === 'ar' ? 'ar' : 'en', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

const siteUrl = 'https://anxietyaidtools.com'
const ogImageUrl = article.value?.coverImage 
  ? (article.value.coverImage.startsWith('http') ? article.value.coverImage : `${siteUrl}${article.value.coverImage}`)
  : `${siteUrl}/anxiety-og.webp`

if (article.value) {
  useSeoMeta({
    title: article.value.title,
    description: article.value.summary,
    ogTitle: article.value.title,
    ogDescription: article.value.summary,
    ogImage: ogImageUrl,
    ogImageWidth: '1200',
    ogImageHeight: '630',
    ogType: 'article',
    ogUrl: `${siteUrl}${article.value._path}`,
    articlePublishedTime: article.value.date,
    articleAuthor: article.value.author,
    articleTag: article.value.tags,
    twitterCard: 'summary_large_image',
    twitterTitle: article.value.title,
    twitterDescription: article.value.summary,
    twitterImage: ogImageUrl,
  })
}
</script>

<template>
  <div class="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 dark:from-slate-900 dark:to-slate-800 py-8 transition-colors duration-300">
    <main id="main-content" tabindex="-1">
      <article class="max-w-4xl mx-auto px-4">
        <!-- Breadcrumb -->
        <nav class="mb-6" aria-label="Breadcrumb">
          <NuxtLink 
            :to="localePath('/blog')" 
            class="text-purple-600 dark:text-purple-400 hover:underline flex items-center gap-2"
          >
            <Icon name="ph:arrow-right" class="rotate-180" />
            {{ $t('blog.backToArticles') }}
          </NuxtLink>
        </nav>

        <!-- Header -->
        <header v-if="article" class="mb-8">
          <div class="flex flex-wrap gap-2 mb-4">
            <span
              v-for="tag in article.tags"
              :key="tag"
              class="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 text-sm rounded-full"
            >
              {{ tag }}
            </span>
          </div>
          
          <h1 class="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4 leading-tight">
            {{ article.title }}
          </h1>
          
          <div class="flex items-center gap-4 text-gray-600 dark:text-slate-400">
            <span>{{ article.author }}</span>
            <span>•</span>
            <time :datetime="article.date">{{ formatDate(article.date) }}</time>
            <span>•</span>
            <span>{{ article.readTime }} {{ $t('blog.minRead') }}</span>
          </div>
        </header>

        <!-- Cover Image -->
        <div v-if="article?.coverImage" class="mb-8 rounded-2xl overflow-hidden bg-gray-200 dark:bg-slate-700">
          <NuxtImg
            :src="article.coverImage"
            :alt="article.title"
            class="w-full aspect-video object-cover"
            sizes="(max-width: 1024px) 100vw, 1024px"
          />
        </div>

        <!-- Content -->
        <div v-if="article" class="prose prose-lg dark:prose-invert max-w-none mb-12
                    prose-headings:font-bold prose-headings:text-gray-900 dark:prose-headings:text-white
                    prose-h2:text-3xl prose-h2:mt-12 prose-h2:mb-4
                    prose-h3:text-2xl prose-h3:mt-8 prose-h3:mb-3
                    prose-h4:text-xl prose-h4:mt-6 prose-h4:mb-2
                    prose-p:text-gray-700 dark:prose-p:text-slate-300 prose-p:leading-relaxed prose-p:mb-4
                    prose-a:text-purple-600 dark:prose-a:text-purple-400 prose-a:no-underline hover:prose-a:underline
                    prose-strong:text-gray-900 dark:prose-strong:text-white prose-strong:font-semibold
                    prose-code:text-purple-600 dark:prose-code:text-purple-400 prose-code:bg-purple-50 dark:prose-code:bg-purple-900/20 prose-code:px-1 prose-code:py-0.5 prose-code:rounded
                    prose-pre:bg-gray-900 dark:prose-pre:bg-slate-950 prose-pre:text-gray-100
                    prose-ul:text-gray-700 dark:prose-ul:text-slate-300 prose-ul:my-6
                    prose-ol:text-gray-700 dark:prose-ol:text-slate-300 prose-ol:my-6
                    prose-li:my-2
                    prose-blockquote:border-l-purple-600 dark:prose-blockquote:border-l-purple-400 prose-blockquote:bg-purple-50 dark:prose-blockquote:bg-purple-900/10 prose-blockquote:py-2 prose-blockquote:px-4 prose-blockquote:rounded-r
                    prose-hr:border-gray-300 dark:prose-hr:border-slate-700 prose-hr:my-8
                    prose-img:rounded-lg prose-img:shadow-lg">
          <ContentRenderer :value="article" />
        </div>

        <!-- Related Articles -->
        <section v-if="relatedArticles && relatedArticles.length > 0" class="mt-16 pt-8 border-t border-gray-200 dark:border-slate-700">
          <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            {{ $t('blog.relatedArticles') }}
          </h2>
          <div class="grid gap-6 md:grid-cols-3">
            <NuxtLink
              v-for="related in relatedArticles"
              :key="related._path"
              :to="related._path"
              class="group"
            >
              <article class="bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow hover:shadow-lg transition-shadow h-full flex flex-col">
                <div v-if="related.coverImage" class="aspect-video overflow-hidden bg-gray-200 dark:bg-slate-700">
                  <NuxtImg
                    :src="related.coverImage"
                    :alt="related.title"
                    class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div class="p-4 flex-1 flex flex-col">
                  <h3 class="font-bold text-gray-900 dark:text-white mb-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                    {{ related.title }}
                  </h3>
                  <p class="text-sm text-gray-700 dark:text-slate-300 line-clamp-2 flex-1">
                    {{ related.summary }}
                  </p>
                  <div class="mt-3 text-xs text-gray-600 dark:text-slate-400">
                    {{ related.readTime }} {{ $t('blog.minRead') }}
                  </div>
                </div>
              </article>
            </NuxtLink>
          </div>
        </section>
      </article>
    </main>
  </div>
</template>
