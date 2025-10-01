import { defineNuxtConfig } from "nuxt/config";

export default defineNuxtConfig({
  ssr: true,
  devtools: { enabled: false },
  $production: {
    scripts: {
      registry: {
        googleAnalytics: {
          id: 'G-TMXBQDETE3',
        }
      }
    }
  },
  runtimeConfig: {
    public: {
      baseUrl: process.env.VITE_BASE_URL || 'https://2l2.gmd.gdn'
    }
  },

  nitro: {
    preset: "cloudflare_pages",
    cloudflare: {
      deployConfig: true,
      nodeCompat: true,
    },
    compressPublicAssets: true,
    logLevel: 4,
    prerender: {
      autoSubfolderIndex: false,
      crawlLinks: true,
      failOnError: false,
      routes: ['/']
    }
  },
  vite: {
    server: {
      allowedHosts: true
    }
  },

  modules: [
    "@nuxt/eslint",
    "@nuxtjs/device",
    "@nuxt/icon",
    "@nuxt/image",
    "@nuxt/content",
    "@nuxtjs/tailwindcss",
    "@nuxtjs/color-mode",
    "@nuxtjs/google-fonts",
    "@nuxtjs/seo",
    "@nuxtjs/i18n",
    '@sentry/nuxt/module',
    "@vite-pwa/nuxt",
    '@nuxt/scripts',
  ],

  css: [
    '@/assets/css/reduce-motion.css'
  ],

  content: {
    highlight: {
      theme: {
        default: 'github-light',
        dark: 'github-dark'
      }
    },
    markdown: {
      toc: {
        depth: 3,
        searchDepth: 3
      }
    }
  },

  tailwindcss: {
    cssPath: "~/assets/css/tailwind.css",
    configPath: "tailwind.config.ts",
    exposeConfig: false,
    viewer: true,
  },

  postcss: {
    plugins: {
      "postcss-import": {},
      tailwindcss: {},
      autoprefixer: {},
    },
  },

  app: {
    head: {
      charset: "utf-8",
      viewport: "width=device-width, initial-scale=1, viewport-fit=cover",
      link: [
        { rel: 'icon', type: 'image/png', href: '/2l2-icon.png' },
        { rel: 'apple-touch-icon', href: '/2l2-icon.png' }
      ],
      meta: [
        { name: 'theme-color', content: '#0ea5e9' },
        { name: 'apple-mobile-web-app-capable', content: 'yes' },
        { name: 'apple-mobile-web-app-status-bar-style', content: 'black-translucent' }
      ],
    },
  },

  image: {
    provider: process.env.NODE_ENV === 'production' ? 'ipxStatic' : 'ipx',
    quality: 80,
    format: ["avif", "webp", "jpg"],
    domains: [],
    dir: 'public',
    screens: {
      xs: 320,
      sm: 640,
      md: 768,
      lg: 1024,
      xl: 1280,
      xxl: 1536
    },
    densities: [1, 2],
    presets: {
      blog: {
        modifiers: {
          format: 'webp',
          quality: 80,
          width: 800,
          height: 450
        }
      }
    }
  },

  googleFonts: {
    families: {
      Inter: [100, 200, 300, 400, 500, 600, 700, 800, 900],
      Alexandria: [100, 200, 300, 400, 500, 600, 700, 800, 900],
    },
    display: "swap",
    prefetch: true,
    preconnect: true,
  },

  site: {
    url: 'https://2l2.gmd.gdn',
    name: '2L2 - قلق',
  },

  ogImage: {
    enabled: true,
    defaults: {
      component: 'NuxtSeo',
      width: 1200,
      height: 630,
    },
  },

  seo: {
    meta: {
      ogImage: '/anxiety-og.webp',
      twitterCard: 'summary_large_image',
      themeColor: '#0ea5e9',
      robots: 'index, follow',
    }
  },

  schemaOrg: {
    identity: 'Organization',
  },

  i18n: {
    baseUrl: 'https://2l2.gmd.gdn',
    compilation: {
      strictMessage: false,
    },
    fallbackLocale: 'en',
    missingWarn: false,
    fallbackWarn: false,
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_redirected',
      redirectOn: 'root',
      alwaysRedirect: false,
      cookieCrossOrigin: false,
      cookieSecure: true
    },
    locales: [
      {
        code: 'ar',
        language: 'ar',
        name: 'العربية',
        dir: 'rtl',
        files: [
          'ar/navigation.json',
          'ar/techniques.json',
          'ar/exercises.json',
          'ar/pages.json',
          'ar/meta.json'
        ]
      },{
        code: 'ar-SA',
        language: 'ar-SA',
        name: 'العربية (السعودية)',
        dir: 'rtl',
        files: [
          'ar-SA/navigation.json',
          'ar-SA/techniques.json',
          'ar-SA/exercises.json',
          'ar-SA/pages.json',
          'ar-SA/meta.json'
        ]
      },{
        code: 'ar-EG',
        language: 'ar-EG',
        name: 'المصرية',
        dir: 'rtl',
        files: [
          'ar-EG/navigation.json',
          'ar-EG/techniques.json',
          'ar-EG/exercises.json',
          'ar-EG/pages.json',
          'ar-EG/meta.json'
        ]
      },{
        code: 'ar-SY',
        language: 'ar-SY',
        name: 'الشامية',
        dir: 'rtl',
        files: [
          'ar-SY/navigation.json',
          'ar-SY/techniques.json',
          'ar-SY/exercises.json',
          'ar-SY/pages.json',
          'ar-SY/meta.json'
        ]
      },{
        code: 'ar-MA',
        language: 'ar-MA',
        name: 'الدارجة',
        dir: 'rtl',
        files: [
          'ar-MA/navigation.json',
          'ar-MA/techniques.json',
          'ar-MA/exercises.json',
          'ar-MA/pages.json',
          'ar-MA/meta.json'
        ]
      },
      {
        code: 'en',
        language: 'en-US',
        name: 'English',
        files: [
          'en/navigation.json',
          'en/techniques.json',
          'en/exercises.json',
          'en/pages.json',
          'en/meta.json'
        ]
      },
      {
        code: 'fr',
        language: 'fr',
        name: 'Français',
        files: [
          'fr/navigation.json',
          'fr/techniques.json',
          'fr/exercises.json',
          'fr/pages.json',
          'fr/meta.json'
        ]
      },
      {
        code: 'pt',
        language: 'pt-BR',
        name: 'Português Brasileiro',
        files: [
          'pt/navigation.json',
          'pt/techniques.json',
          'pt/exercises.json',
          'pt/pages.json',
          'pt/meta.json'
        ]
      },
      {
        code: 'zh',
        language: 'zh-CN',
        name: '简体中文',
        files: [
          'zh/navigation.json',
          'zh/techniques.json',
          'zh/exercises.json',
          'zh/pages.json',
          'zh/meta.json'
        ]
      },
      {
        code: 'ru',
        language: 'ru',
        name: 'Русский',
        files: [
          'ru/navigation.json',
          'ru/techniques.json',
          'ru/exercises.json',
          'ru/pages.json',
          'ru/meta.json'
        ]
      },{
        code: 'he',
        language: 'he',
        name: 'Hebrew',
        files: [
          'he/navigation.json',
          'he/techniques.json',
          'he/exercises.json',
          'he/pages.json',
          'he/meta.json'
        ]
      },
    ],
    defaultLocale: 'ar',
    strategy: 'prefix_except_default'
  },

  compatibilityDate: "2024-12-26",

  sentry: {
    enabled: process.env.NODE_ENV === 'production',
    sourceMapsUploadOptions: {
      telemetry: false,
      org: 'boring-dystopia-development',
      project: 'anxietyaidtools',
    },
    dsn: process.env.SENTRY_DSN,
    telemetry: false,
    tracesSampleRate: 0.1,
    profilesSampleRate: 0,
    debug: false
  },

  sourcemap: {
    client: 'hidden',
  },

  pwa: {
    registerType: 'autoUpdate',
    manifest: {
      name: '2L2 - قلق',
      short_name: '2L2',
      start_url: '/',
      scope: '/',
      display: 'standalone',
      theme_color: '#0ea5e9',
      background_color: '#0b0f14',
      description: '2L2 - قلق | أدوات مبنية على الأدلة لإدارة القلق | Evidence-based anxiety relief tools',
      icons: [
        { src: '/2l2-icon.png', sizes: '192x192', type: 'image/png' },
        { src: '/2l2-icon.png', sizes: '512x512', type: 'image/png' },
        { src: '/2l2-icon.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
      ]
    },
    workbox: {
      runtimeCaching: [
        {
          urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
          handler: 'CacheFirst',
          options: { cacheName: 'google-fonts-styles' }
        },
        {
          urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
          handler: 'CacheFirst',
          options: { cacheName: 'google-fonts-files' }
        },
        {
          urlPattern: /\.(?:mp3|wav|ogg|png|jpg|jpeg|gif|svg|webp|avif)$/i,
          handler: 'CacheFirst',
          options: { cacheName: 'assets' }
        },
        {
          urlPattern: /\/api\/.*$/i,
          handler: 'NetworkFirst',
          options: { cacheName: 'api' }
        }
      ]
    }
  },
});
