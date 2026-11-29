<script setup lang="ts">
import { KButton, KDrawer } from '@kuina-ui/vue'
import { Download } from 'lucide-vue-next'
</script>

<template>
  <KDrawer title="Acme Corp" description="Payment received on Nov 21, 2026." dividers>
    <KButton label="Show transaction" />
    <template #body>
      <div
        class="h-full rounded-lg border border-dashed border-line bg-[repeating-linear-gradient(-45deg,currentColor_0_1px,transparent_1px_10px)] light:text-stone-950/10 dark:text-white/10"
      />
    </template>
    <template #footer="{ close }">
      <KButton label="Download receipt" variant="soft" color="gray" :leading-icon="Download" />
      <KButton label="Edit" @click="close" />
    </template>
  </KDrawer>
</template>
