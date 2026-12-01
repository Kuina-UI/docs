<script setup lang="ts">
import { KButton, useToast } from '@kuina-ui/vue'
import { Upload } from 'lucide-vue-next'
import { onBeforeUnmount } from 'vue'

const toast = useToast()
const receiptCount = 8
let uploadInterval: ReturnType<typeof setInterval> | undefined

function uploadReceipts() {
  let uploadedReceiptCount = 0

  clearInterval(uploadInterval)
  toast('Uploading receipts', {
    id: 'receipts-upload',
    description: `0 of ${receiptCount} files`,
    icon: Upload,
    progress: 0,
    duration: Number.POSITIVE_INFINITY,
  })

  uploadInterval = setInterval(() => {
    uploadedReceiptCount++

    if (uploadedReceiptCount < receiptCount) {
      toast.update('receipts-upload', {
        description: `${uploadedReceiptCount} of ${receiptCount} files`,
        progress: Math.round((uploadedReceiptCount / receiptCount) * 100),
      })
      return
    }

    clearInterval(uploadInterval)
    toast.update('receipts-upload', {
      title: 'Receipts uploaded',
      description: `${receiptCount} files are ready to be scanned.`,
      color: 'success',
      icon: undefined,
      progress: undefined,
      duration: 5000,
    })
  }, 600)
}

onBeforeUnmount(() => clearInterval(uploadInterval))
</script>

<template>
  <KButton label="Upload receipts" @click="uploadReceipts" />
</template>
