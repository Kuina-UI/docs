<script setup lang="ts">
import { KButton, useOverlay } from '@kuina-ui/vue'
import { ref } from 'vue'
import RenameBudgetModal from './RenameBudgetModal.vue'

const renameBudgetModal = useOverlay(RenameBudgetModal)
const budgetName = ref('Groceries')

async function renameBudget() {
  const renamedBudget = await renameBudgetModal.open({ budgetName: budgetName.value })

  if (renamedBudget) budgetName.value = renamedBudget
}
</script>

<template>
  <div class="flex flex-wrap items-center gap-3">
    <KButton label="Rename budget" variant="outline" color="gray" @click="renameBudget" />
    <p class="text-sm text-muted">The budget is called {{ budgetName }}.</p>
  </div>
</template>
