<script setup lang="ts">
import { KButton, KCheckbox, KModal } from '@kuina-ui/vue'
import { ref } from 'vue'

const deletesReceipts = ref(true)
</script>

<template>
  <KModal
    title="Delete transaction?"
    description="This will permanently delete the Acme Corp payment of $4,850.00. This can't be undone."
    size="sm"
    alert
    translucent
  >
    <KButton label="Delete transaction" variant="soft" color="danger" />
    <template #body>
      <KCheckbox v-model="deletesReceipts" label="Also delete the receipts attached to this transaction" />
    </template>
    <template #footer="{ close }">
      <KButton label="Cancel" variant="soft" color="gray" autofocus @click="close" />
      <KButton label="Delete transaction" variant="soft" color="danger" @click="close" />
    </template>
  </KModal>
</template>
