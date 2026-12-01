<script setup lang="ts">
import { KButton, useToast } from '@kuina-ui/vue'

const toast = useToast()

function retryPayment() {
  return new Promise<void>((resolve) => setTimeout(resolve, 1500))
}

function sendPayment() {
  toast.danger('Payment failed', {
    description: 'Your bank declined the transfer of $1,250.00 to Jordan Reyes.',
    duration: 10000,
    actions: [{ label: 'Try again', variant: 'solid', color: 'danger', onClick: retryPayment }],
    actionsPlacement: 'bottom',
    onDismiss: (dismissReason) => {
      if (dismissReason === 'action') toast.success('Payment sent', { description: '$1,250.00 is on its way.' })
    },
  })
}
</script>

<template>
  <KButton label="Send $1,250.00" @click="sendPayment" />
</template>
