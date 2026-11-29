<script setup lang="ts">
import { KButton, KDrawer } from '@kuina-ui/vue'
import { ListFilter } from 'lucide-vue-next'
</script>

<template>
  <KDrawer title="Filters" description="Narrow down the transactions you see." side="bottom">
    <KButton label="Filters" variant="outline" color="gray" :leading-icon="ListFilter" />
    <template #body>
      <div
        class="h-48 rounded-lg border border-dashed border-line bg-[repeating-linear-gradient(-45deg,currentColor_0_1px,transparent_1px_10px)] light:text-stone-950/10 dark:text-white/10"
      />
    </template>
    <template #footer="{ close }">
      <KButton label="Reset" variant="soft" color="gray" />
      <KButton label="Show 42 transactions" @click="close" />
    </template>
  </KDrawer>
</template>
