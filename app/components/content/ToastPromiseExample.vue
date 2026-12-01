<script setup lang="ts">
import { KButton, useToast } from '@kuina-ui/vue'

const toast = useToast()

function exportTransactions() {
  return new Promise<number>((resolve) => setTimeout(() => resolve(248), 2000))
}

function startExport() {
  toast.promise(exportTransactions(), {
    loading: { title: 'Exporting transactions…', description: 'This can take a few seconds.' },
    success: (exportedCount) => ({ title: 'Export ready', description: `${exportedCount} transactions exported.` }),
    error: 'The export failed',
  })
}
</script>

<template>
  <KButton label="Export transactions" @click="startExport" />
</template>
