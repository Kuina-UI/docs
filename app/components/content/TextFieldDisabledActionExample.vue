<script setup lang="ts">
import { KTextField } from '@kuina-ui/vue'
import { Check, Pencil } from 'lucide-vue-next'
import { ref } from 'vue'

const email = ref('avery.collins@example.com')
const isEditingEmail = ref(false)
</script>

<template>
  <div class="w-full">
    <KTextField
      v-model="email"
      label="Email address"
      type="email"
      :disabled="!isEditingEmail"
      keep-trailing-action-enabled
      :trailing-action-label="isEditingEmail ? 'Done' : 'Edit'"
      :trailing-action-icon="isEditingEmail ? Check : Pencil"
      @trailing-action-click="isEditingEmail = !isEditingEmail"
    />
  </div>
</template>
