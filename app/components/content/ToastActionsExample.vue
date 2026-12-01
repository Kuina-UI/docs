<script setup lang="ts">
import { KButton, useToast } from '@kuina-ui/vue'
import { ref } from 'vue'

const toast = useToast()
const transactionStatus = ref('The Acme Corp payment is in your list.')

function deleteTransaction() {
  transactionStatus.value = 'The Acme Corp payment was deleted.'

  toast('Transaction deleted', {
    actions: [
      {
        label: 'Undo',
        onClick: () => {
          transactionStatus.value = 'The Acme Corp payment is back in your list.'
        },
      },
    ],
  })
}

function showStatementReady() {
  toast('Statement ready', {
    description: 'Your October 2026 statement is ready to download as a PDF.',
    actions: [{ label: 'Dismiss' }, { label: 'Download', variant: 'solid', color: 'neutral' }],
    actionsPlacement: 'bottom',
  })
}
</script>

<template>
  <div class="flex flex-wrap items-center gap-3">
    <KButton label="Delete transaction" variant="soft" color="danger" @click="deleteTransaction" />
    <KButton label="Prepare statement" variant="outline" color="gray" @click="showStatementReady" />
    <p class="text-sm text-muted">{{ transactionStatus }}</p>
  </div>
</template>
