<script setup lang="ts">
import { KButton, KModal } from '@kuina-ui/vue'
</script>

<template>
  <KModal
    title="Your November report is ready"
    description="See where your money went this month, by category and by merchant."
    size="sm"
    translucent
  >
    <KButton label="Show report" variant="soft" color="gray" />
    <template #footer="{ close }">
      <KButton label="Later" variant="soft" color="gray" @click="close" />
      <KButton label="Open report" @click="close" />
    </template>
  </KModal>
</template>
