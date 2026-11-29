<script setup lang="ts">
import { KButton, KDrawer } from '@kuina-ui/vue'
import { Bell } from 'lucide-vue-next'
</script>

<template>
  <KDrawer title="Notifications" size="sm" inset>
    <KButton label="Notifications" variant="outline" color="gray" :leading-icon="Bell" />
    <template #body>
      <div
        class="h-full rounded-lg border border-dashed border-line bg-[repeating-linear-gradient(-45deg,currentColor_0_1px,transparent_1px_10px)] light:text-stone-950/10 dark:text-white/10"
      />
    </template>
  </KDrawer>
</template>
