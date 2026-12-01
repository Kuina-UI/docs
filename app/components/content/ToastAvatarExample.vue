<script setup lang="ts">
import { KButton, useToast } from '@kuina-ui/vue'

const toast = useToast()
const { resolvePublicFileUrl } = usePublicFileUrl()

function showReceivedMoney() {
  toast('Jordan Reyes', {
    description: 'Sent you $50.00 for dinner on Friday.',
    avatar: { name: 'Jordan Reyes', imageUrl: resolvePublicFileUrl('/avatars/jordan-reyes.webp') },
    timestamp: '2 min ago',
  })
}

function showMoneyRequest() {
  toast('Maya Chen', {
    description: 'Requested $120.00 for the concert tickets.',
    avatar: { name: 'Maya Chen' },
    timestamp: 'Just now',
  })
}
</script>

<template>
  <div class="flex flex-wrap gap-3">
    <KButton label="Money received" variant="outline" color="gray" @click="showReceivedMoney" />
    <KButton label="Money request" variant="outline" color="gray" @click="showMoneyRequest" />
  </div>
</template>
