# 🚀 Cloudflare Pages Deployment Guide

## ✅ Pre-Deployment Checklist

- ✅ Git repository initialized
- ✅ All files committed
- ✅ Build tested locally
- ✅ Environment variables identified
- ✅ PWA icons ready (using 2l2 icon.png)
- ✅ OG images configured (anxiety-og.webp)

---

## 🎯 Deployment Options

### Option 1: Git Integration (Recommended) ⭐

**Advantages:**
- Auto-deploy on every push
- Preview deployments for branches
- Easy rollbacks
- CI/CD built-in

**Steps:**

#### 1. Push to GitHub

```bash
# Add remote (replace with your repo URL)
git remote add origin https://github.com/YOUR_USERNAME/anxietykit.git

# Push to GitHub
git branch -M main
git push -u origin main
```

#### 2. Connect to Cloudflare Pages

1. Go to [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. Click **"Workers & Pages"** → **"Create application"** → **"Pages"**
3. Click **"Connect to Git"**
4. Select your repository
5. Configure build settings:

**Build Configuration:**
```
Framework preset: Nuxt.js
Build command: npm run build
Build output directory: .output/public
Root directory: /
Node version: 20
```

#### 3. Environment Variables

Add these in Cloudflare Pages settings:

| Variable | Value | Required |
|----------|-------|----------|
| `NODE_VERSION` | `20` | ✅ Yes |
| `SENTRY_DSN` | Your Sentry DSN | ⚠️ Optional |

#### 4. Deploy!

Click **"Save and Deploy"** - Your site will build and deploy automatically!

---

### Option 2: Direct Upload with Wrangler

**Advantages:**
- Deploy immediately without Git
- Good for testing
- Manual control

**Steps:**

#### 1. Install Wrangler

```bash
npm install -g wrangler
```

#### 2. Login to Cloudflare

```bash
wrangler login
```

#### 3. Build Your Project

```bash
npm run build
```

#### 4. Deploy

```bash
npx wrangler pages deploy .output/public --project-name=2l2-anxiety
```

---

## 🔧 Build Configuration Details

### Nuxt Config (Already Set)

Your `nuxt.config.ts` is already configured for Cloudflare Pages:

```typescript
nitro: {
  preset: "cloudflare_pages",
  cloudflare: {
    deployConfig: true,
    nodeCompat: true,
  },
  compressPublicAssets: true,
  prerender: {
    autoSubfolderIndex: false,
    crawlLinks: true,
    failOnError: false,
  }
}
```

### Build Output

After building, you'll have:
- `.output/public/` - Static files
- `.output/server/` - Server functions (for SSR)

---

## 🌐 Custom Domain Setup

### After Deployment

1. Go to your Cloudflare Pages project
2. Click **"Custom domains"**
3. Click **"Set up a custom domain"**
4. Enter your domain (e.g., `2l2.app` or `anxietyaidtools.com`)
5. Follow DNS instructions

**DNS Records (if using Cloudflare DNS):**
```
Type: CNAME
Name: @ (or www)
Target: your-project.pages.dev
Proxy: Enabled (orange cloud)
```

---

## 🔐 Environment Variables

### Production Variables

Set these in Cloudflare Pages → Settings → Environment variables:

```bash
# Required
NODE_VERSION=20

# Optional (for error tracking)
SENTRY_DSN=https://your-sentry-dsn@sentry.io/project-id

# Optional (for custom base URL)
VITE_BASE_URL=https://your-domain.com
```

---

## 🧪 Testing Your Deployment

### 1. Check Build Logs

In Cloudflare Pages dashboard:
- View build logs for errors
- Check build time (should be 2-5 minutes)
- Verify all files deployed

### 2. Test Your Site

Visit your `*.pages.dev` URL and test:

- ✅ Homepage loads
- ✅ All pages accessible
- ✅ PWA install prompt appears
- ✅ Offline mode works
- ✅ Images load correctly
- ✅ i18n works (Arabic/English)
- ✅ Dark mode toggle works
- ✅ Floating FAB works
- ✅ Blog pages load
- ✅ OG images work (test with Facebook Debugger)

### 3. Test PWA Installation

**On Mobile:**
1. Visit your site
2. Look for "Add to Home Screen" prompt
3. Install the app
4. Open from home screen
5. Test offline mode (airplane mode)

### 4. Test Social Sharing

**Facebook Debugger:**
https://developers.facebook.com/tools/debug/
- Enter your URL
- Click "Scrape Again"
- Verify OG image shows

**Twitter Card Validator:**
https://cards-dev.twitter.com/validator
- Enter your URL
- Verify card preview

---

## 🚨 Troubleshooting

### Build Fails

**Error: "Module not found"**
```bash
# Solution: Clear cache and rebuild
rm -rf node_modules .nuxt .output
npm install
npm run build
```

**Error: "Out of memory"**
```bash
# Solution: Increase Node memory
NODE_OPTIONS="--max-old-space-size=4096" npm run build
```

### PWA Not Installing

**Issue: No install prompt**
- ✅ Check HTTPS (required for PWA)
- ✅ Verify manifest in DevTools → Application → Manifest
- ✅ Check service worker registered
- ✅ Ensure icons exist at `/2l2 icon.png`

### Images Not Loading

**Issue: 404 on images**
- ✅ Check image paths (should be `/image.png` not `./image.png`)
- ✅ Verify images in `public/` folder
- ✅ Check Cloudflare Pages asset serving

### i18n Not Working

**Issue: Routes not found**
- ✅ Verify `strategy: 'prefix_except_default'` in config
- ✅ Check locale files exist
- ✅ Test with `/en/` prefix

---

## 📊 Performance Optimization

### After Deployment

1. **Enable Cloudflare Features:**
   - Auto Minify (JS, CSS, HTML)
   - Brotli compression
   - HTTP/3
   - Early Hints

2. **Check Lighthouse Scores:**
   ```bash
   npx lighthouse https://your-domain.com --view
   ```

3. **Monitor with Analytics:**
   - Cloudflare Web Analytics (free)
   - Google Analytics (already configured)
   - Sentry (if enabled)

---

## 🔄 Continuous Deployment

### Auto-Deploy on Push

With Git integration, every push to `main` branch will:
1. Trigger a new build
2. Run tests (if configured)
3. Deploy to production
4. Update your live site

### Preview Deployments

Every pull request gets:
- Unique preview URL
- Full environment
- Test before merging

---

## 📱 Post-Deployment Checklist

After your site is live:

- [ ] Test on real mobile devices (iOS & Android)
- [ ] Install PWA and test offline
- [ ] Share on social media and verify OG images
- [ ] Test all pages and features
- [ ] Check Lighthouse scores
- [ ] Set up custom domain (if applicable)
- [ ] Configure DNS
- [ ] Test with different locales
- [ ] Verify analytics tracking
- [ ] Test dark mode
- [ ] Check console for errors

---

## 🎉 Success Metrics

Your deployment is successful when:

✅ **Build Status:** Green checkmark in Cloudflare
✅ **Site Loads:** All pages accessible
✅ **PWA Works:** Installable and works offline
✅ **Performance:** Lighthouse score 90+
✅ **SEO:** All meta tags present
✅ **Social:** OG images display correctly
✅ **Mobile:** Works on all devices
✅ **i18n:** Both Arabic and English work

---

## 🆘 Support Resources

- **Cloudflare Pages Docs:** https://developers.cloudflare.com/pages/
- **Nuxt Deployment:** https://nuxt.com/docs/getting-started/deployment
- **PWA Docs:** https://vite-pwa-org.netlify.app/
- **Your Implementation Docs:** See `COMPLETE_IMPLEMENTATION_SUMMARY.md`

---

## 🚀 Quick Deploy Commands

```bash
# Option 1: Git Integration
git add .
git commit -m "deploy: update site"
git push origin main

# Option 2: Direct Upload
npm run build
npx wrangler pages deploy .output/public --project-name=2l2-anxiety

# Option 3: Preview Build
npm run build
npm run preview
```

---

**Your site is ready to deploy!** 🎉

Choose your deployment method and follow the steps above. Your 2L2 anxiety relief app will be live in minutes!
