# Blog/Articles System Implementation Guide

## ✅ What's Been Implemented

### 1. Module Configuration
- ✅ Added `@nuxt/content` to dependencies
- ✅ Configured content module in `nuxt.config.ts`
- ✅ Set up syntax highlighting (light/dark themes)
- ✅ Configured table of contents (TOC) generation

### 2. Content Structure
Created `/content/articles/` directory with:
- `/ar/` - Arabic articles
- `/en/` - English articles (to be added)

### 3. Sample Article
Created comprehensive sample: `understanding-anxiety.md`
- Full frontmatter metadata
- Structured content with headings
- Internal links to tools
- Reading time estimate
- Tags and categories

## 📋 Next Steps to Complete

### Phase 1: Core Blog Pages (30 minutes)

#### 1. Create Blog Listing Page
**File**: `pages/blog/index.vue`

```vue
<script setup lang="ts">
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

useSeoMeta({
  title: () => t('meta.blog.title'),
  description: () => t('meta.blog.description'),
})
</script>

<template>
  <div class="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-700 py-8">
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
              <div v-if="article.coverImage" class="aspect-video overflow-hidden">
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
              <div v-if="article.coverImage" class="aspect-video overflow-hidden">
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
  </div>
</template>

<script lang="ts">
function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString('ar', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}
</script>
```

#### 2. Create Article Detail Page
**File**: `pages/blog/[...slug].vue`

```vue
<script setup lang="ts">
const route = useRoute()
const { locale, t } = useI18n()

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

useSeoMeta({
  title: article.value.title,
  description: article.value.summary,
  ogTitle: article.value.title,
  ogDescription: article.value.summary,
  ogImage: article.value.coverImage,
  articlePublishedTime: article.value.date,
  articleAuthor: article.value.author,
  articleTag: article.value.tags,
})
</script>

<template>
  <div class="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 dark:from-slate-900 dark:to-slate-800 py-8">
    <article class="max-w-4xl mx-auto px-4">
      <!-- Breadcrumb -->
      <nav class="mb-6">
        <NuxtLink to="/blog" class="text-purple-600 dark:text-purple-400 hover:underline flex items-center gap-2">
          <Icon name="ph:arrow-right" class="rotate-180" />
          {{ $t('blog.backToArticles') }}
        </NuxtLink>
      </nav>

      <!-- Header -->
      <header class="mb-8">
        <div class="flex flex-wrap gap-2 mb-4">
          <span
            v-for="tag in article.tags"
            :key="tag"
            class="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 text-sm rounded-full"
          >
            {{ tag }}
          </span>
        </div>
        
        <h1 class="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
          {{ article.title }}
        </h1>
        
        <div class="flex items-center gap-4 text-gray-600 dark:text-slate-400">
          <span>{{ article.author }}</span>
          <span>•</span>
          <time>{{ formatDate(article.date) }}</time>
          <span>•</span>
          <span>{{ article.readTime }} {{ $t('blog.minRead') }}</span>
        </div>
      </header>

      <!-- Cover Image -->
      <div v-if="article.coverImage" class="mb-8 rounded-2xl overflow-hidden">
        <NuxtImg
          :src="article.coverImage"
          :alt="article.title"
          class="w-full aspect-video object-cover"
          sizes="(max-width: 1024px) 100vw, 1024px"
        />
      </div>

      <!-- Content -->
      <div class="prose prose-lg dark:prose-invert max-w-none mb-12
                  prose-headings:font-bold prose-headings:text-gray-900 dark:prose-headings:text-white
                  prose-p:text-gray-700 dark:prose-p:text-slate-300 prose-p:leading-relaxed
                  prose-a:text-purple-600 dark:prose-a:text-purple-400 prose-a:no-underline hover:prose-a:underline
                  prose-strong:text-gray-900 dark:prose-strong:text-white
                  prose-code:text-purple-600 dark:prose-code:text-purple-400
                  prose-pre:bg-gray-900 dark:prose-pre:bg-slate-950
                  prose-ul:text-gray-700 dark:prose-ul:text-slate-300
                  prose-ol:text-gray-700 dark:prose-ol:text-slate-300">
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
            <article class="bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow hover:shadow-lg transition-shadow">
              <div v-if="related.coverImage" class="aspect-video overflow-hidden">
                <NuxtImg
                  :src="related.coverImage"
                  :alt="related.title"
                  class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div class="p-4">
                <h3 class="font-bold text-gray-900 dark:text-white mb-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                  {{ related.title }}
                </h3>
                <p class="text-sm text-gray-700 dark:text-slate-300 line-clamp-2">
                  {{ related.summary }}
                </p>
              </div>
            </article>
          </NuxtLink>
        </div>
      </section>
    </article>
  </div>
</template>

<script lang="ts">
function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString('ar', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}
</script>
```

### Phase 2: Navigation & Discovery (15 minutes)

#### 1. Add Blog Link to Navigation
Update `i18n/locales/en/navigation.json`:
```json
{
  "navigation": {
    "blog": "Blog",
    "articles": "Articles"
  }
}
```

Update `i18n/locales/ar/navigation.json`:
```json
{
  "navigation": {
    "blog": "المدونة",
    "articles": "المقالات"
  }
}
```

#### 2. Update AppHeader Component
Add blog link to the main navigation

#### 3. Add Latest Articles to Homepage
Create a component to show 3 latest articles on the home page

### Phase 3: i18n Translations (10 minutes)

Add to `i18n/locales/en/pages.json`:
```json
{
  "blog": {
    "title": "Articles & Resources",
    "subtitle": "Evidence-based information and practical guides for managing anxiety",
    "featured": "Featured Articles",
    "allArticles": "All Articles",
    "noArticles": "No articles yet. Check back soon!",
    "minRead": "min read",
    "backToArticles": "Back to Articles",
    "relatedArticles": "Related Articles",
    "categories": {
      "understanding": "Understanding Anxiety",
      "techniques": "Techniques & Tips",
      "stories": "Stories & Experiences",
      "research": "Research & Evidence"
    }
  }
}
```

Add to `i18n/locales/ar/pages.json`:
```json
{
  "blog": {
    "title": "المقالات والموارد",
    "subtitle": "معلومات مبنية على الأدلة وأدلة عملية لإدارة القلق",
    "featured": "مقالات مميزة",
    "allArticles": "جميع المقالات",
    "noArticles": "لا توجد مقالات بعد. تحقق مرة أخرى قريباً!",
    "minRead": "دقيقة قراءة",
    "backToArticles": "العودة إلى المقالات",
    "relatedArticles": "مقالات ذات صلة",
    "categories": {
      "understanding": "فهم القلق",
      "techniques": "تقنيات ونصائح",
      "stories": "قصص وتجارب",
      "research": "بحث وأدلة"
    }
  }
}
```

### Phase 4: More Sample Articles (30 minutes)

Create 3-5 more articles covering:
1. Breathing techniques deep dive
2. Cognitive distortions explained
3. Sleep and anxiety connection
4. Exercise for mental health
5. When to seek professional help

### Phase 5: Visual Enhancements (20 minutes)

#### 1. Create Article Cover Images
Place placeholder images in `/public/images/articles/`

#### 2. Add Reading Progress Bar
Create `components/ReadingProgress.vue`:
```vue
<template>
  <div class="fixed top-0 left-0 right-0 h-1 bg-gray-200 dark:bg-slate-800 z-50">
    <div
      class="h-full bg-gradient-to-r from-purple-600 to-indigo-600 transition-all duration-150"
      :style="{ width: `${progress}%` }"
    />
  </div>
</template>

<script setup lang="ts">
const progress = ref(0)

onMounted(() => {
  const updateProgress = () => {
    const scrollTop = window.scrollY
    const docHeight = document.documentElement.scrollHeight - window.innerHeight
    progress.value = (scrollTop / docHeight) * 100
  }

  window.addEventListener('scroll', updateProgress)
  onUnmounted(() => window.removeEventListener('scroll', updateProgress))
})
</script>
```

### Phase 6: Related Articles on Tool Pages (15 minutes)

Create `components/RelatedArticles.vue`:
```vue
<script setup lang="ts">
const props = defineProps<{
  tags: string[]
  limit?: number
}>()

const { locale } = useI18n()

const { data: articles } = await useAsyncData(`related-articles-${props.tags.join('-')}`, () =>
  queryContent(`/articles/${locale.value}`)
    .where({ tags: { $in: props.tags } })
    .limit(props.limit || 3)
    .find()
)
</script>

<template>
  <section v-if="articles && articles.length > 0" class="mt-8">
    <h2 class="text-2xl font-bold mb-4">{{ $t('blog.relatedArticles') }}</h2>
    <div class="grid gap-4 md:grid-cols-3">
      <NuxtLink
        v-for="article in articles"
        :key="article._path"
        :to="article._path"
        class="block p-4 bg-white dark:bg-slate-800 rounded-lg hover:shadow-lg transition-shadow"
      >
        <h3 class="font-semibold mb-2">{{ article.title }}</h3>
        <p class="text-sm text-gray-600 dark:text-slate-400">{{ article.summary }}</p>
      </NuxtLink>
    </div>
  </section>
</template>
```

Then add to tool pages:
```vue
<RelatedArticles :tags="['breathing', 'techniques']" />
```

## 📝 Content Writing Guidelines

### Article Frontmatter Template
```yaml
---
title: "عنوان المقال"
date: "2025-10-01"
author: "اسم الكاتب"
tags: ["tag1", "tag2", "tag3"]
category: "الفئة"
summary: "ملخص قصير للمقال (150-200 حرف)"
coverImage: "/images/articles/article-name.jpg"
featured: false
readTime: 8
---
```

### Content Structure Best Practices

1. **Opening**: Start with a clear introduction (2-3 paragraphs)
2. **Headings**: Use H2 for main sections, H3 for subsections
3. **Lists**: Use bullet points and numbered lists for clarity
4. **Examples**: Include practical examples and scenarios
5. **Links**: Link to relevant tools and other articles
6. **Conclusion**: Summarize key takeaways
7. **Resources**: Link to related tools/articles
8. **Disclaimer**: Always include mental health disclaimer

### Tone & Voice

- **Empathetic**: Acknowledge the reader's struggles
- **Supportive**: Offer hope and encouragement
- **Educational**: Provide evidence-based information
- **Practical**: Give actionable advice
- **Non-judgmental**: Avoid stigmatizing language
- **Accessible**: Use simple, clear language

### SEO Best Practices

- **Title**: 50-60 characters, include main keyword
- **Summary**: 150-160 characters for meta description
- **Headings**: Use keywords naturally in H2/H3
- **Images**: Always include alt text
- **Links**: Internal links to tools and other articles
- **Length**: Aim for 1000-2000 words for comprehensive articles

## 🎨 Design Principles

### Typography
- **Headings**: Bold, clear hierarchy
- **Body**: 18-20px, 1.7 line-height
- **Max width**: 700-750px for optimal readability
- **Spacing**: Generous margins and padding

### Colors
- **Primary**: Purple/Indigo for links and accents
- **Text**: Dark gray on light, light gray on dark
- **Backgrounds**: Soft gradients, avoid pure white/black
- **Accents**: Use sparingly for emphasis

### Images
- **Aspect ratio**: 16:9 for cover images
- **Quality**: High resolution but optimized
- **Style**: Calm, professional, relevant
- **Alt text**: Descriptive for accessibility

### Spacing
- **Sections**: 4-6rem between major sections
- **Paragraphs**: 1.5-2rem between paragraphs
- **Lists**: 0.75-1rem between items

## 📊 Performance Checklist

- [ ] Images optimized (WebP/AVIF)
- [ ] Lazy loading enabled
- [ ] Static generation configured
- [ ] Syntax highlighting lightweight
- [ ] No unnecessary JavaScript
- [ ] Proper caching headers
- [ ] Preload critical fonts
- [ ] Minimize layout shifts

## 🚀 Deployment

### Build Command
```bash
pnpm build
```

### Content Updates
Articles are built at compile time. To update:
1. Add/edit markdown files in `/content/articles/`
2. Rebuild and redeploy
3. Or use ISR (Incremental Static Regeneration) if needed

### Cloudflare Pages
Content is automatically included in the build. No special configuration needed.

## 📚 Resources

- [Nuxt Content Docs](https://content.nuxt.com/)
- [Markdown Guide](https://www.markdownguide.org/)
- [Tailwind Typography](https://tailwindcss.com/docs/typography-plugin)
- [Mental Health Writing Guidelines](https://www.mind.org.uk/media-a/4121/language-guide-2017.pdf)

---

**Status**: Configuration complete. Ready to create pages and add more content.
**Estimated time to complete**: 2-3 hours for full implementation
