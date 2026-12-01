<script setup lang="ts">
import { KButton, useToast } from '@kuina-ui/vue'
import { ScanLine } from 'lucide-vue-next'

const toast = useToast()

function showScannedReceipt() {
  toast('Receipt scanned', { description: 'Acme Corp, $4,850.00 on Nov 21.', icon: ScanLine })
}

function showRefreshNotice() {
  toast.info('Balances are refreshed every 15 minutes.', { showIcon: false })
}
</script>

<template>
  <div class="flex flex-wrap gap-3">
    <KButton label="Your own icon" variant="outline" color="gray" @click="showScannedReceipt" />
    <KButton label="No icon" variant="outline" color="gray" @click="showRefreshNotice" />
  </div>
</template>
