<script setup lang="ts">
import { KButton, KModal } from '@kuina-ui/vue'

const modalSizes = ['sm', 'md', 'lg', 'xl'] as const
</script>

<template>
  <div class="flex flex-wrap gap-3">
    <KModal
      v-for="modalSize in modalSizes"
      :key="modalSize"
      :size="modalSize"
      :title="`Size ${modalSize}`"
      description="On a small screen, the modal takes the whole width, minus 16px on each side."
    >
      <KButton :label="modalSize" variant="outline" color="gray" />
    </KModal>
  </div>
</template>
