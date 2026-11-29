<script setup lang="ts">
import { KButton, KModal } from '@kuina-ui/vue'
import { ref } from 'vue'

const preventedCloseCount = ref(0)
</script>

<template>
  <div class="flex flex-wrap items-center gap-3">
    <KModal
      title="Importing your statement"
      description="Wait until the 214 transactions are imported, or cancel the import."
      :dismissible="false"
      :close="false"
      @close-prevented="preventedCloseCount++"
    >
      <KButton label="Import statement" />
      <template #footer="{ close }">
        <KButton label="Cancel import" variant="soft" color="gray" @click="close" />
      </template>
    </KModal>
    <p class="text-sm text-muted">Closing was prevented {{ preventedCloseCount }} times.</p>
  </div>
</template>
