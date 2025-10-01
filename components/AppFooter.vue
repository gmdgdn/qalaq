<script setup>
const { locale, locales } = useI18n()
const switchLocalePath = useSwitchLocalePath()
</script>

<template>
  <footer class="modern-footer">
    <div class="footer-container">
      <!-- Main Footer Content -->
      <div class="footer-main">
        <div class="footer-brand">
          <div class="flex items-center justify-center gap-3 mb-3">
            <img src="/2l2 icon.png" alt="2L2 Logo" class="w-8 h-8 object-contain" />
            <h3 class="brand-title mb-0">2L2 - قلق</h3>
          </div>
          <p class="brand-description">{{ $t('footer.description') }}</p>
        </div>
      </div>
      
      <!-- Disclaimer -->
      <div class="footer-disclaimer">
        <p class="disclaimer-text">
          {{ $t('footer.disclaimer') }}
        </p>
      </div>

      <!-- License -->
      <div class="footer-license">
        <p class="license-text">
          Open Source • GPL License • 2025
        </p>
      </div>

      <!-- Creator Credits -->
      <div class="footer-credits">
        <p class="credits-text">
          Created by 
          <a 
            href="https://x.com/5ormmm" 
            target="_blank" 
            rel="noopener noreferrer"
            class="creator-link"
          >
            @5ormmm
          </a>
        </p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.modern-footer {
  background: linear-gradient(to bottom, rgba(249, 250, 251, 0.8), rgba(243, 244, 246, 0.9));
  backdrop-filter: blur(20px);
  border-top: 1px solid rgba(0, 0, 0, 0.06);
  padding: 3rem 1rem calc(2rem + env(safe-area-inset-bottom)) 1rem;
  transition: all 0.3s ease;
}

.footer-container {
  max-width: 1280px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.footer-main {
  display: flex;
  justify-content: center;
  align-items: center;
}

.footer-brand {
  text-align: center;
  max-width: 600px;
}

.brand-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: #111827;
  margin-bottom: 0.75rem;
  font-family: 'Alexandria', sans-serif;
}

.brand-description {
  font-size: 0.9375rem;
  color: #6b7280;
  line-height: 1.6;
  font-family: 'Alexandria', sans-serif;
}

.footer-disclaimer {
  padding-top: 2rem;
  border-top: 1px solid rgba(0, 0, 0, 0.06);
}

.disclaimer-text {
  font-size: 0.8125rem;
  color: #9ca3af;
  text-align: center;
  line-height: 1.6;
  max-width: 800px;
  margin: 0 auto;
}

.footer-license {
  padding-top: 1.5rem;
  border-top: 1px solid rgba(0, 0, 0, 0.06);
}

.license-text {
  font-size: 0.75rem;
  color: #9ca3af;
  text-align: center;
  font-weight: 500;
}

.footer-credits {
  padding-top: 1rem;
}

.credits-text {
  font-size: 0.75rem;
  color: #9ca3af;
  text-align: center;
  font-weight: 500;
}

.creator-link {
  color: #3b82f6;
  text-decoration: none;
  font-weight: 600;
  transition: color 0.2s ease;
}

.creator-link:hover {
  color: #2563eb;
  text-decoration: underline;
}

/* Dark mode */
.dark .modern-footer {
  background: linear-gradient(to bottom, rgba(17, 24, 39, 0.9), rgba(15, 23, 42, 0.95));
  border-top-color: rgba(255, 255, 255, 0.1);
}

.dark .brand-title {
  color: #f9fafb;
}

.dark .brand-description {
  color: #9ca3af;
}

.dark .footer-disclaimer {
  border-top-color: rgba(255, 255, 255, 0.1);
}

.dark .disclaimer-text {
  color: #6b7280;
}

.dark .footer-license {
  border-top-color: rgba(255, 255, 255, 0.1);
}

.dark .license-text {
  color: #6b7280;
}

.dark .credits-text {
  color: #6b7280;
}

.dark .creator-link {
  color: #60a5fa;
}

.dark .creator-link:hover {
  color: #93c5fd;
}

/* Mobile responsive */
@media (max-width: 640px) {
  .modern-footer {
    padding: 2rem 1rem calc(1.5rem + env(safe-area-inset-bottom)) 1rem;
  }
  
  .brand-title {
    font-size: 1.125rem;
  }
  
  .brand-description {
    font-size: 0.875rem;
  }
}

/* RTL Support */
[dir="rtl"] .footer-brand {
  text-align: center;
}
</style>