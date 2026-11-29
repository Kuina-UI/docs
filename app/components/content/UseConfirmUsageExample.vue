<script setup lang="ts">
import { KButton, useConfirm } from '@kuina-ui/vue'
import { ref } from 'vue'

const confirm = useConfirm()
const transactionStatus = ref('The transaction is still there.')

async function deleteTransaction() {
  const isConfirmed = await confirm({
    title: 'Delete transaction?',
    description: "This will permanently delete the Acme Corp payment of $4,850.00. This can't be undone.",
    confirmLabel: 'Delete transaction',
    destructive: true,
  })

  transactionStatus.value = isConfirmed ? 'The transaction was deleted.' : 'The transaction is still there.'
}
</script>

<template>
  <div class="flex flex-wrap items-center gap-3">
    <KButton label="Delete transaction" variant="soft" color="danger" @click="deleteTransaction" />
    <p class="text-sm text-muted">{{ transactionStatus }}</p>
  </div>
</template>
