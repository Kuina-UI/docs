<script setup lang="ts">
import { KButton, useToast } from '@kuina-ui/vue'

const toast = useToast()

function showBottomCountdown() {
  toast.success('Payment sent', { description: '$1,250.00 is on its way to Jordan Reyes.', countdown: true })
}

function showTopCountdown() {
  toast.info('Exchange rates updated', {
    description: "Balances in other currencies now use today's rates.",
    countdown: 'top',
  })
}
</script>

<template>
  <div class="flex flex-wrap gap-3">
    <KButton label="Bottom edge" variant="outline" color="gray" @click="showBottomCountdown" />
    <KButton label="Top edge" variant="outline" color="gray" @click="showTopCountdown" />
  </div>
</template>
