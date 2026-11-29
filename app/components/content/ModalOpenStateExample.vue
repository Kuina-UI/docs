<script setup lang="ts">
import { KButton, KModal } from '@kuina-ui/vue'
import { ref } from 'vue'

const isModalOpen = ref(false)
const closingCount = ref(0)
</script>

<template>
  <div class="flex flex-wrap items-center gap-3">
    <KButton label="Sync accounts" variant="outline" color="gray" @click="isModalOpen = true" />
    <p class="text-sm text-muted">
      The modal is {{ isModalOpen ? 'open' : 'closed' }}, and finished closing {{ closingCount }} times.
    </p>
  </div>
  <KModal
    v-model:open="isModalOpen"
    title="Accounts synced"
    description="Your 3 accounts are up to date."
    size="sm"
    @after-close="closingCount++"
  >
    <template #footer="{ close }">
      <KButton label="Done" @click="close" />
    </template>
  </KModal>
</template>
