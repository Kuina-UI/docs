<script setup lang="ts">
import { KButton, useToast } from '@kuina-ui/vue'

const toast = useToast()

function saveBudget() {
  toast('Budget saved', { description: 'Groceries now has a $450.00 monthly limit.' })
}
</script>

<template>
  <KButton label="Save budget" @click="saveBudget" />
</template>
