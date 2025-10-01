# TODO - Before Deployment

## 🚨 Critical (Required for PWA)

### 1. Generate PWA Icons
The PWA won't install without proper icons.

```bash
cd public/icons

# Option A: Using ImageMagick/GraphicsMagick
magick ../aat.svg -resize 192x192 icon-192.png
magick ../aat.svg -resize 512x512 icon-512.png
magick ../aat.svg -resize 512x512 -gravity center -background "#0ea5e9" -extent 512x512 maskable-512.png

# Option B: Use online tool
# Visit: https://realfavicongenerator.net/
# Upload: public/aat.svg
# Download and place in public/icons/
```

**Files needed**:
- [ ] `public/icons/icon-192.png`
- [ ] `public/icons/icon-512.png`
- [ ] `public/icons/maskable-512.png`

---

## 🌍 Important (i18n Completeness)

### 2. Add Arabic Translations for New Pages

Copy the English translation structure to all Arabic locales:

#### Files to update:
- [ ] `i18n/locales/ar/navigation.json`
- [ ] `i18n/locales/ar/pages.json`
- [ ] `i18n/locales/ar/meta.json`
- [ ] `i18n/locales/ar-SA/navigation.json`
- [ ] `i18n/locales/ar-SA/pages.json`
- [ ] `i18n/locales/ar-SA/meta.json`
- [ ] `i18n/locales/ar-EG/navigation.json`
- [ ] `i18n/locales/ar-EG/pages.json`
- [ ] `i18n/locales/ar-EG/meta.json`
- [ ] `i18n/locales/ar-SY/navigation.json`
- [ ] `i18n/locales/ar-SY/pages.json`
- [ ] `i18n/locales/ar-SY/meta.json`
- [ ] `i18n/locales/ar-MA/navigation.json`
- [ ] `i18n/locales/ar-MA/pages.json`
- [ ] `i18n/locales/ar-MA/meta.json`

**Keys to add**:

**navigation.json**:
```json
{
  "navigation": {
    "panic": "الذعر",
    "breathing": "التنفس",
    "grounding": "التأريض",
    "journal": "اليومية"
  }
}
```

**pages.json** - Add entire `panic` and `journal` sections (translate from English)

**meta.json** - Add `panic` and `journal` meta tags

---

## 🧪 Testing (Before Production)

### 3. Local Testing

```bash
# Install dependencies (if not done)
pnpm install

# Development server
pnpm dev

# Test production build
pnpm build
pnpm preview
```

**Test checklist**:
- [ ] All pages load without errors
- [ ] Mobile dock appears on all pages
- [ ] Panic page: emergency contact saves/loads
- [ ] Journal page: entries save/load/export
- [ ] Language switcher works
- [ ] Dark mode toggle works
- [ ] No console errors

### 4. PWA Testing (After Deploy)

**Must test on HTTPS** (PWA requires secure context):

- [ ] Service worker registers (DevTools → Application → Service Workers)
- [ ] Manifest validates (DevTools → Application → Manifest)
- [ ] Install prompt appears on mobile
- [ ] App installs successfully
- [ ] Offline mode works (DevTools → Network → Offline)
- [ ] Icons display correctly in app drawer

---

## 🚀 Deployment

### 5. Cloudflare Pages Setup

#### Option A: Git Integration (Recommended)

1. Go to [Cloudflare Pages Dashboard](https://dash.cloudflare.com/?to=/:account/pages)
2. Click "Create a project" → "Connect to Git"
3. Select your repository
4. Configure build:
   - **Build command**: `pnpm run build` (or `npx nuxi build`)
   - **Build output**: `.output/public`
   - **Root directory**: `/`
5. Add environment variables:
   - `NODE_VERSION`: `20`
   - `SENTRY_DSN`: (optional, your Sentry DSN)
6. Click "Save and Deploy"

#### Option B: Direct Upload

```bash
# Build
pnpm build

# Deploy with wrangler
npx wrangler pages deploy .output/public
```

**Deployment checklist**:
- [ ] Build succeeds on Cloudflare
- [ ] Site loads at *.pages.dev URL
- [ ] Custom domain configured (if applicable)
- [ ] SSL certificate active
- [ ] Environment variables set

---

## 🔧 Optional Enhancements

### 6. Sentry Error Tracking

If you want error tracking in production:

1. Sign up at [sentry.io](https://sentry.io)
2. Create a new Nuxt project
3. Get your DSN
4. Add to Cloudflare Pages environment variables:
   - `SENTRY_DSN`: `https://...@sentry.io/...`

### 7. Analytics Verification

- [ ] Google Analytics tracking (already configured: G-TMXBQDETE3)
- [ ] Cloudflare Analytics enabled (automatic)

### 8. Performance Optimization

If you enable Cloudflare Image Transformations:

```typescript
// nuxt.config.ts
image: {
  provider: 'cloudflare',
  cloudflare: { 
    baseURL: 'https://anxietyaidtools.com' 
  }
}
```

---

## 📱 Mobile Testing Checklist

Test on real devices (iOS & Android):

### iOS Safari
- [ ] Safe-area insets work (no content behind notch)
- [ ] Bottom dock doesn't overlap home indicator
- [ ] Install prompt appears
- [ ] Installed app opens in standalone mode
- [ ] Status bar color correct

### Android Chrome
- [ ] Install prompt appears
- [ ] Maskable icon displays correctly
- [ ] Offline mode works
- [ ] Theme color applied

---

## 🎨 Design Polish (Optional)

### 9. Customize Theme Colors

If you want to adjust the theme:

**nuxt.config.ts**:
```typescript
app: {
  head: {
    meta: [
      { name: 'theme-color', content: '#0ea5e9' } // Change this
    ]
  }
}

pwa: {
  manifest: {
    theme_color: '#0ea5e9', // Change this
    background_color: '#0b0f14' // And this
  }
}
```

---

## 📊 Success Metrics

After deployment, verify:

### Lighthouse Scores (Target)
Run: `npx lighthouse https://your-domain.com --view`

- [ ] Performance: 90+
- [ ] Accessibility: 100
- [ ] Best Practices: 95+
- [ ] SEO: 100
- [ ] PWA: ✓ Installable

### Core Web Vitals
Check in [PageSpeed Insights](https://pagespeed.web.dev/):

- [ ] LCP < 2.5s
- [ ] FID < 100ms
- [ ] CLS < 0.1

---

## 🐛 Known Issues to Monitor

### TypeScript Warnings
You may see these warnings (non-breaking):
- `fallbackLocale` not in type (i18n config - safe to ignore)
- `dsn` not in type (Sentry config - works at runtime)

These are TypeScript definition issues and don't affect functionality.

### Browser Compatibility
- PWA features require HTTPS
- Service Workers not supported in IE11 (acceptable)
- Safe-area insets require iOS 11+ (acceptable)

---

## 📝 Documentation

### 10. Update README

Consider adding to your README.md:

```markdown
## New Features

- 🚨 **Panic Mode**: Emergency anxiety relief with one-tap access
- 📓 **Thought Journal**: Label and reframe anxious thoughts
- 📱 **Mobile-First**: Optimized for touch with bottom navigation
- 🔌 **Offline Support**: Full PWA with service worker caching
- ♿ **Accessible**: WCAG 2.1 AA compliant with reduced motion support

## Installation

Visit [anxietyaidtools.com](https://anxietyaidtools.com) on mobile and tap "Install App" when prompted.
```

---

## ✅ Final Pre-Launch Checklist

Before announcing the update:

- [ ] PWA icons generated and in place
- [ ] Arabic translations added for new pages
- [ ] Local testing passed
- [ ] Deployed to Cloudflare Pages
- [ ] PWA installs successfully on mobile
- [ ] Offline mode tested and working
- [ ] No console errors in production
- [ ] Lighthouse scores meet targets
- [ ] Custom domain configured (if applicable)
- [ ] README updated with new features

---

## 🆘 Troubleshooting

### PWA not installing
1. Check icons exist: `ls public/icons/`
2. Verify manifest: DevTools → Application → Manifest
3. Ensure HTTPS (required for PWA)
4. Clear cache and reload

### Build fails on Cloudflare
1. Check Node version is 20+ in environment variables
2. Verify all dependencies in package.json
3. Check build logs for specific errors

### Translations missing
1. Ensure all locale files have the new keys
2. Check for JSON syntax errors
3. Restart dev server after translation changes

---

**Need Help?**
- Check `IMPLEMENTATION_SUMMARY.md` for detailed documentation
- Check `DEPLOYMENT.md` for deployment instructions
- Review Nuxt docs: https://nuxt.com/docs
- Review Cloudflare Pages docs: https://developers.cloudflare.com/pages/

---

**Status**: ✅ Implementation complete, ready for icon generation and deployment
