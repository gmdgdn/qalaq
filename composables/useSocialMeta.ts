export const useSocialMeta = (options: {
  title: string
  description: string
  image?: string
  type?: 'website' | 'article'
  url?: string
  author?: string
  publishedTime?: string
  tags?: string[]
}) => {
  const siteUrl = 'https://anxietyaidtools.com'
  const defaultImage = `${siteUrl}/anxiety-og.webp`
  
  const ogImage = options.image 
    ? (options.image.startsWith('http') ? options.image : `${siteUrl}${options.image}`)
    : defaultImage

  const metaTags: Record<string, any> = {
    title: options.title,
    description: options.description,
    ogTitle: options.title,
    ogDescription: options.description,
    ogImage: ogImage,
    ogImageWidth: '1200',
    ogImageHeight: '630',
    ogImageAlt: '2L2 - قلق - Anxiety Relief Tools',
    ogType: options.type || 'website',
    ogUrl: options.url || siteUrl,
    ogSiteName: '2L2 - قلق',
    twitterCard: 'summary_large_image',
    twitterTitle: options.title,
    twitterDescription: options.description,
    twitterImage: ogImage,
    twitterImageAlt: '2L2 - قلق - Anxiety Relief Tools',
  }

  // Add article-specific meta tags
  if (options.type === 'article') {
    if (options.publishedTime) {
      metaTags.articlePublishedTime = options.publishedTime
    }
    if (options.author) {
      metaTags.articleAuthor = options.author
    }
    if (options.tags && options.tags.length > 0) {
      metaTags.articleTag = options.tags
    }
  }

  useSeoMeta(metaTags)
}
