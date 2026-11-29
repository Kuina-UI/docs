<script setup lang="ts">
import { KButton, KDrawer } from '@kuina-ui/vue'

const drawerSizes = ['sm', 'md', 'lg', 'xl'] as const
</script>

<template>
  <div class="flex flex-wrap gap-3">
    <KDrawer v-for="drawerSize in drawerSizes" :key="drawerSize" :size="drawerSize" :title="`Size ${drawerSize}`">
      <KButton :label="drawerSize" variant="outline" color="gray" />
      <template #body>
        <div
          class="h-full rounded-lg border border-dashed border-line bg-[repeating-linear-gradient(-45deg,currentColor_0_1px,transparent_1px_10px)] light:text-stone-950/10 dark:text-white/10"
        />
      </template>
    </KDrawer>
  </div>
</template>
