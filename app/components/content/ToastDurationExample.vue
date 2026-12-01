<script setup lang="ts">
import { KButton, useToast } from '@kuina-ui/vue'

const toast = useToast()

function copyAccountNumber() {
  toast.success('Copied to clipboard', { duration: 2000 })
}

function goOffline() {
  toast.warning('You are offline', {
    id: 'offline-notice',
    description: 'Changes are saved on this device until you are back online.',
    duration: Number.POSITIVE_INFINITY,
    dismissible: false,
  })
}

function goBackOnline() {
  toast.dismiss('offline-notice')
}
</script>

<template>
  <div class="flex flex-wrap gap-3">
    <KButton label="Copy account number" variant="outline" color="gray" @click="copyAccountNumber" />
    <KButton label="Go offline" variant="outline" color="gray" @click="goOffline" />
    <KButton label="Back online" variant="outline" color="gray" @click="goBackOnline" />
  </div>
</template>
