<script setup lang="ts">
import { KButton, KModal, KSelectField, KTextField } from '@kuina-ui/vue'
import { ref } from 'vue'

const merchant = ref('Acme Corp')
const category = ref('salary')
const categoryOptions = [
  { value: 'salary', label: 'Salary' },
  { value: 'freelance', label: 'Freelance' },
  { value: 'refund', label: 'Refund' },
]
</script>

<template>
  <KModal title="Edit transaction" description="Change how this transaction appears in your reports.">
    <KButton label="Edit transaction" />
    <template #body>
      <div class="flex flex-col gap-3">
        <KTextField v-model="merchant" label="Merchant" size="3xl" />
        <KSelectField v-model="category" label="Category" :options="categoryOptions" size="3xl" />
      </div>
    </template>
    <template #footer="{ close }">
      <KButton label="Cancel" variant="soft" color="gray" @click="close" />
      <KButton label="Save changes" @click="close" />
    </template>
  </KModal>
</template>
