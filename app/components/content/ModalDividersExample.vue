<script setup lang="ts">
import { KButton, KModal } from '@kuina-ui/vue'

const termsParagraphs = [
  'Kuina keeps your transactions, budgets and receipts so you can see where your money goes. You stay the owner of everything you add.',
  'We store your data in the region you chose when you created your account, and we never sell it. Your bank connections are read only.',
  'You can export every transaction as a CSV file at any time, and delete your account from the settings. Deleted data is gone after 30 days.',
  'Receipts you upload are scanned to fill in the merchant, the date and the amount. You can correct anything the scan gets wrong.',
  'Shared budgets are visible to the people you invite. They can add transactions but cannot see your other accounts.',
  'We may change these terms. When we do, we tell you by email at least 30 days before the change applies.',
]
</script>

<template>
  <KModal title="Terms of service" description="Last updated on November 1, 2026." dividers>
    <KButton label="Read the terms" variant="outline" color="gray" />
    <template #body>
      <div class="flex flex-col gap-3 text-sm text-muted">
        <p v-for="termsParagraph in termsParagraphs" :key="termsParagraph">{{ termsParagraph }}</p>
      </div>
    </template>
    <template #footer="{ close }">
      <KButton label="Decline" variant="soft" color="gray" @click="close" />
      <KButton label="Accept" @click="close" />
    </template>
  </KModal>
</template>
