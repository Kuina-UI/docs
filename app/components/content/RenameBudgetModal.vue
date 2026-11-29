<script setup lang="ts">
import { KButton, KModal, KTextField } from '@kuina-ui/vue'
import { ref } from 'vue'

const props = defineProps<{ budgetName: string }>()

const emit = defineEmits<{ close: [renamedBudget: string] }>()

const renamedBudget = ref(props.budgetName)
</script>

<template>
  <KModal title="Rename budget" description="Pick a name you will recognize in your reports." size="sm">
    <template #body>
      <form id="rename-budget-form" @submit.prevent="emit('close', renamedBudget)">
        <KTextField v-model="renamedBudget" label="Budget name" size="3xl" />
      </form>
    </template>
    <template #footer="{ close }">
      <KButton label="Cancel" variant="soft" color="gray" @click="close" />
      <KButton label="Rename" type="submit" form="rename-budget-form" />
    </template>
  </KModal>
</template>
