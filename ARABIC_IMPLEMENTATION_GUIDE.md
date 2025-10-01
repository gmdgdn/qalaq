# Arabic Language Implementation Guide (Saudi Dialect)
## أدوات مساعدة القلق - دليل التنفيذ

## ✅ **What We've Done**

### 1. Created Saudi Arabic Locale Files
Located in: `i18n/locales/ar-SA/`

- ✅ `navigation.json` - All navigation, header, hero content
- ✅ `techniques.json` - All 9 technique names and descriptions  
- ✅ `pages.json` - About, Resources, Footer content
- ✅ `exercises.json` - Exercise interface terms, buttons, labels
- ✅ `meta.json` - SEO metadata for all pages

### 2. Updated Nuxt Configuration
- ✅ Added `ar-SA` locale to `nuxt.config.ts`
- ✅ Set `dir: 'rtl'` for right-to-left layout
- ✅ Configured proper language tag: `ar-SA` (Arabic - Saudi Arabia)

## 📋 **What Still Needs To Be Done**

### **Priority 1: RTL Layout Support**

1. **Update Tailwind Configuration** (`tailwind.config.ts`)
   ```typescript
   module.exports = {
     // ... existing config
     plugins: [
       require('@tailwindcss/typography'),
       require('@tailwindcss/rtl')  // Add this plugin
     ]
   }
   ```

2. **Install RTL Plugin**
   ```bash
   npm install @tailwindcss/rtl
   ```

3. **Update Vue Components for RTL**
   Add RTL-aware classes to key components:
   - `components/AppHeader.vue` - Logo and menu positioning
   - `components/TechniquesGrid.vue` - Grid flow direction
   - `components/Breadcrumb.vue` - Arrow directions
   - All exercise components - Text alignment

4. **CSS Adjustments** (create `assets/css/rtl.css`)
   ```css
   [dir="rtl"] {
     direction: rtl;
     text-align: right;
   }
   
   [dir="rtl"] .ltr-only {
     direction: ltr;
     text-align: left;
   }
   ```

### **Priority 2: Font Support**

1. **Add Arabic Font to Google Fonts** (`nuxt.config.ts`)
   ```typescript
   googleFonts: {
     families: {
       Inter: [100, 200, 300, 400, 500, 600, 700, 800, 900],
       'Noto Sans Arabic': [100, 200, 300, 400, 500, 600, 700, 800, 900],  // Add this
       // OR use 'Cairo', 'Tajawal', 'Amiri' for better Arabic readability
     },
     display: "swap",
     prefetch: true,
     preconnect: true,
   }
   ```

2. **Apply Font Conditionally**
   ```css
   /* In your global CSS */
   :lang(ar) {
     font-family: 'Noto Sans Arabic', 'Cairo', sans-serif;
   }
   ```

### **Priority 3: Complete Translation Content**

The exercises.json file has core content but needs:
- Full grounding exercise steps (all 5 senses)
- All muscle groups for PMR (currently only 2/18)
- Complete visualization scene narratives
- All thought labeling categories
- Sound therapy frequency descriptions
- Scientific content translations
- Educational content ("How it Works" sections)

### **Priority 4: Testing & Refinement**

1. **Language Switcher Component**
   Update or create language switcher to include Arabic option

2. **Test RTL Layout**
   - Navigation menus
   - Card layouts  
   - Exercise interfaces
   - Modal dialogs
   - Form inputs

3. **Test Content Flow**
   - Ensure numbers remain LTR (123 not ١٢٣)
   - Icons and arrows flip appropriately
   - Spacing looks natural

4. **Cultural Review**
   Have Saudi Arabic speakers review:
   - Mental health terminology appropriateness
   - Cultural sensitivity
   - Tone and formality level

## 📁 **File Structure**

```
anxietykit/
├── i18n/
│   └── locales/
│       ├── ar-SA/           ✅ NEW - Saudi Arabic
│       │   ├── navigation.json
│       │   ├── techniques.json
│       │   ├── exercises.json
│       │   ├── pages.json
│       │   └── meta.json
│       ├── ar/              ⚠️ Optional - Modern Standard Arabic
│       ├── en/
│       ├── fr/
│       ├── pt/
│       ├── zh/
│       ├── ru/
│       └── he/
├── nuxt.config.ts           ✅ UPDATED - Added ar-SA locale
└── ARABIC_TRANSLATION_COMPLETE.md  ✅ Reference document
```

## 🚀 **Quick Start Commands**

```bash
# Install dependencies (if needed)
npm install @tailwindcss/rtl

# Run development server
npm run dev

# Visit Arabic version
# http://localhost:3000/ar-SA

# Build for production
npm run build
```

## 🎨 **Recommended Fonts for Arabic**

### **Best Options:**
1. **Cairo** - Modern, geometric, great for UI
   - Best for: Headings and body text
   - Weight: 200-900
   
2. **Tajawal** - Clean, web-optimized
   - Best for: Body text and interfaces
   - Weight: 200-900

3. **Noto Sans Arabic** - Google's comprehensive Arabic font
   - Best for: Universal support
   - Weight: 100-900

### **For Traditional/Elegant Look:**
4. **Amiri** - Classical Arabic calligraphy style
   - Best for: Headers or special content
   - More decorative

## 💡 **Implementation Tips**

### **1. RTL-Safe Component Patterns**

```vue
<!-- Instead of fixed left/right -->
<div class="ml-4">  ❌ Bad

<!-- Use start/end (auto-flips for RTL) -->
<div class="ms-4">  ✅ Good
<div class="me-4">  ✅ Good

<!-- Or use conditional classes -->
<div :class="[$i18n.locale === 'ar-SA' ? 'mr-4' : 'ml-4']">
```

### **2. Icon Direction Handling**

```vue
<Icon 
  name="ph:arrow-right" 
  :class="{'rotate-180': $i18n.locale === 'ar-SA'}" 
/>
```

### **3. Number Formatting**

```javascript
// Keep Western Arabic numerals (123) not Eastern (١٢٣)
// Most Saudi interfaces use Western numerals
const formattedNumber = new Intl.NumberFormat('en-US').format(123)
```

## 🌍 **Other Arabic Dialects Available**

You have translations ready for 5 Arabic dialects:

1. **Modern Standard Arabic (MSA)** - `ar` ✅ Universal
2. **Saudi/Gulf Dialect** - `ar-SA` ✅ Implemented  
3. **Egyptian Dialect** - `ar-EG` ⚠️ Ready to implement
4. **Levantine Dialect** - `ar-SY` ⚠️ Ready to implement  
5. **Maghrebi Dialect** - `ar-MA` ⚠️ Ready to implement

To add more dialects, repeat the same process:
- Create folder: `i18n/locales/ar-EG/`
- Add translation files
- Update `nuxt.config.ts`

## 🔍 **SEO Considerations**

The Arabic version includes:
- ✅ Proper `lang="ar-SA"` attribute
- ✅ RTL direction in HTML
- ✅ Localized meta titles and descriptions
- ✅ hreflang tags (auto-generated by Nuxt)
- ✅ Saudi-specific keywords

## 📊 **Testing Checklist**

- [ ] Language switcher shows "العربية (السعودية)"
- [ ] All text displays in Arabic
- [ ] Layout flows right-to-left
- [ ] Numbers remain in Western format (123)
- [ ] Icons and arrows flip appropriately
- [ ] Buttons and forms work correctly
- [ ] Exercise timers and progress bars work
- [ ] Mobile responsive in RTL
- [ ] Accessibility features maintained
- [ ] SEO metadata correct

## 🆘 **Troubleshooting**

### **Text Shows English Instead of Arabic**
- Check file paths in `nuxt.config.ts` match actual files
- Verify JSON syntax is valid (no trailing commas)
- Clear `.nuxt` cache: `rm -rf .nuxt && npm run dev`

### **Layout Breaks in RTL**
- Check for hardcoded left/right values in CSS
- Use Tailwind's `start/end` utilities instead
- Test with browser RTL emulation

### **Fonts Look Broken**
- Verify Arabic font is loaded in DevTools Network tab
- Check font-family applies to `:lang(ar)` selector
- Ensure font supports Arabic Unicode range

## 📞 **Need Help?**

Common resources for Arabic web development:
- [Arabic Typography Guide](https://www.aratype.com/)
- [RTL Styling Guide](https://rtlstyling.com/)
- [Tailwind RTL Plugin](https://github.com/20lives/tailwindcss-rtl)

---

## ✨ **Next Steps**

1. Install RTL plugin
2. Test the Arabic locale locally
3. Add Arabic font
4. Review translations with native speaker
5. Complete remaining translation content
6. Test thoroughly on mobile devices
7. Deploy to production!

**Target Launch Date:** [Your Date]
**Status:** 70% Complete (Core infrastructure done, refinement needed)
