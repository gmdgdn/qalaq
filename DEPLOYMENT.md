# Deployment Guide

## Cloudflare Pages Deployment

### Option 1: SSR on the Edge (Recommended)

This provides server-side rendering on Cloudflare's edge network for optimal performance.

#### Via Git Integration

1. **Connect Repository**
   - Go to Cloudflare Pages dashboard
   - Click "Create a project" → "Connect to Git"
   - Select your repository

2. **Build Settings**
   - **Build command**: `npx nuxi build` (or `pnpm run build`)
   - **Build output directory**: `.output/public` (auto-detected)
   - **Root directory**: `/` (default)

3. **Environment Variables**
   - `NODE_VERSION`: `20` (or your preferred version)
   - `SENTRY_DSN`: Your Sentry DSN (optional, for error tracking)

4. **Deploy**
   - Click "Save and Deploy"
   - Nuxt auto-detects Cloudflare Pages (zero-config)

#### Via Direct Upload (wrangler)

```bash
# Build for Cloudflare Pages
npx nuxi build --preset=cloudflare_pages

# Deploy with wrangler
npx wrangler pages deploy .output/public
```

### Option 2: Static Generation

For a fully static site without SSR:

```bash
# Generate static site
npx nuxi generate

# Deploy
npx wrangler pages deploy .output/public
```

## Configuration

### Already Configured

✅ `nitro.preset: "cloudflare_pages"` - Auto-detects Cloudflare Pages  
✅ `nitro.prerender.autoSubfolderIndex: false` - Prevents redirect issues  
✅ PWA with offline support and asset caching  
✅ Security headers via `public/_headers`  
✅ Image optimization (AVIF, WebP, JPG)  
✅ Sentry error tracking (production only)

### Custom Domain

1. Go to your Pages project → Custom domains
2. Add your domain (e.g., `anxietyaidtools.com`)
3. Update DNS records as instructed
4. SSL is automatic via Cloudflare

### Environment Variables

Set these in Cloudflare Pages dashboard:

- `SENTRY_DSN` - Sentry error tracking (optional)
- `VITE_BASE_URL` - Your production URL (default: https://anxietyaidtools.com)

## PWA Icons

Before deploying, generate PWA icons:

```bash
# Using your existing aat.svg
cd public/icons

# With ImageMagick
magick ../aat.svg -resize 192x192 icon-192.png
magick ../aat.svg -resize 512x512 icon-512.png
magick ../aat.svg -resize 512x512 -gravity center -background "#0ea5e9" -extent 512x512 maskable-512.png
```

Or use an online tool: https://realfavicongenerator.net/

## Cloudflare Features (Optional)

### Image Transformations

If you enable Cloudflare Image Transformations on your zone:

```ts
// nuxt.config.ts
image: {
  provider: 'cloudflare',
  cloudflare: { 
    baseURL: 'https://anxietyaidtools.com' 
  }
}
```

### KV/D1/R2 Bindings

For future data persistence beyond local-first:

1. Create KV namespace: `npx wrangler kv:namespace create JOURNAL`
2. Add to `wrangler.toml`:
   ```toml
   [[kv_namespaces]]
   binding = "JOURNAL"
   id = "your-namespace-id"
   ```
3. Access in code: `event.context.cloudflare.env.JOURNAL`

See: https://developers.cloudflare.com/pages/framework-guides/deploy-a-nuxt-site/

## Testing Locally

```bash
# Development
pnpm dev

# Test production build locally
pnpm build
pnpm preview

# Test with Cloudflare Workers emulation
npx wrangler pages dev .output/public
```

## Performance Checklist

- ✅ PWA installable with offline support
- ✅ Service worker caches fonts, images, audio
- ✅ Image optimization (AVIF/WebP)
- ✅ Lazy loading for heavy libs (GSAP, Three.js)
- ✅ Reduced motion support
- ✅ Mobile-first with safe-area insets
- ✅ Security headers configured

## Monitoring

- **Sentry**: Error tracking (configured, needs DSN)
- **Cloudflare Analytics**: Built-in (free)
- **Google Analytics**: Configured (G-TMXBQDETE3)

## Troubleshooting

### Build fails on Cloudflare Pages

- Ensure Node version is set to 20+ in environment variables
- Check build logs for missing dependencies
- Verify `package.json` has all required dependencies

### PWA not installing

- Check icons exist in `/public/icons/`
- Verify manifest in browser DevTools → Application → Manifest
- Ensure HTTPS (required for PWA)

### Routes not working

- Verify `nitro.prerender.autoSubfolderIndex: false` is set
- Check Cloudflare Pages routing in dashboard

## Resources

- [Nuxt Cloudflare Docs](https://nuxt.com/deploy/cloudflare)
- [Cloudflare Pages Guide](https://developers.cloudflare.com/pages/framework-guides/deploy-a-nuxt-site/)
- [Vite PWA Docs](https://vite-pwa-org.netlify.app/frameworks/nuxt.html)
