<script setup>
const head = useLocaleHead()
</script>

<template>
  <div class="min-h-dvh flex flex-col mybg">
    <Html :lang="head.htmlAttrs?.lang" :dir="head.htmlAttrs?.dir">
      <Head>
        <template v-for="link in head.link" :key="link.key">
          <Link :id="link.key" :rel="link.rel" :href="link.href" :hreflang="link.hreflang" />
        </template>
        <template v-for="meta in head.meta" :key="meta.key">
          <Meta :id="meta.key" :property="meta.property" :content="meta.content" />
        </template>
      </Head>
      <Body>
        <header class="sticky top-0 z-40 px-4 py-3 bg-slate-950/80 backdrop-blur" :style="{ paddingTop: 'max(0.75rem, env(safe-area-inset-top))' }">
          <AppHeader />
        </header>
        
        <main id="main-content" tabindex="-1" class="flex-1 pb-24">
          <div class="sektion">
            <slot />
          </div>
        </main>
        
        <AppFooter />
        <MobileDock />
      </Body>
    </Html>
  </div>
</template>