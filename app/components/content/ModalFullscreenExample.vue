<script setup lang="ts">
import { KButton, KModal, KTextField } from '@kuina-ui/vue'
import { ref } from 'vue'

const client = ref('Northwind Traders')
const reference = ref('INV-2026-118')
const amount = ref('1,280.00')
const dueDate = ref('Dec 15, 2026')
</script>

<template>
  <KModal title="New invoice" description="Bill a client for work you have done." fullscreen dividers>
    <KButton label="New invoice" />
    <template #body>
      <div class="grid gap-3 sm:grid-cols-2">
        <KTextField v-model="client" label="Client" size="3xl" />
        <KTextField v-model="reference" label="Reference" size="3xl" />
        <KTextField v-model="amount" label="Amount" inputmode="decimal" size="3xl" />
        <KTextField v-model="dueDate" label="Due date" size="3xl" />
      </div>
    </template>
    <template #footer="{ close }">
      <KButton label="Cancel" variant="soft" color="gray" @click="close" />
      <KButton label="Create invoice" @click="close" />
    </template>
  </KModal>
</template>
