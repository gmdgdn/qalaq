<script setup lang="ts">
// Initialize color mode
const colorMode = useColorMode()

// Ensure dark mode is properly initialized
onMounted(() => {
  if (!colorMode.preference) {
    colorMode.preference = 'dark'
  }
})
</script>

<template>
  <NuxtPwaManifest />
  <div>
    <NuxtLayout>
      <div>
        <NuxtPage />
      </div>
    </NuxtLayout>
  </div>
</template>
