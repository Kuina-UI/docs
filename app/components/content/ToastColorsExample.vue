<script setup lang="ts">
import { KButton, type ToastColor, useToast } from '@kuina-ui/vue'

interface ToastColorExample {
  color: ToastColor
  title: string
  description: string
}

const toast = useToast()

const toastColorExamples: ToastColorExample[] = [
  { color: 'primary', title: 'Budget saved', description: 'Groceries now has a $450.00 monthly limit.' },
  { color: 'success', title: 'Payment sent', description: '$1,250.00 is on its way to Jordan Reyes.' },
  {
    color: 'warning',
    title: 'Card expires soon',
    description: 'Your Visa ending in 4821 expires at the end of the month.',
  },
  { color: 'caution', title: 'Unusual activity', description: 'We noticed a sign-in from a new device in Lisbon.' },
  {
    color: 'danger',
    title: 'Payment failed',
    description: 'Your bank declined the transfer. No money left your account.',
  },
  {
    color: 'info',
    title: 'Exchange rates updated',
    description: "Balances in other currencies now use today's rates.",
  },
  {
    color: 'discovery',
    title: 'New: budget insights',
    description: 'See where your money goes with weekly spending summaries.',
  },
]

function showColorExample(toastColorExample: ToastColorExample) {
  toast(toastColorExample.title, { description: toastColorExample.description, color: toastColorExample.color })
}
</script>

<template>
  <div class="flex flex-wrap gap-3">
    <KButton
      v-for="toastColorExample in toastColorExamples"
      :key="toastColorExample.color"
      :label="toastColorExample.color"
      variant="outline"
      color="gray"
      @click="showColorExample(toastColorExample)"
    />
  </div>
</template>
