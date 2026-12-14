<script setup lang="ts">
import { KTextField } from '@kuina-ui/vue'
import { ArrowUpRight } from 'lucide-vue-next'
import { ref } from 'vue'

const website = ref('https://kuina.app')

function visitWebsite() {
  window.open(website.value, '_blank', 'noopener')
}
</script>

<template>
  <div class="w-full">
    <KTextField v-model="website" label="Website" type="url" @trailing-action-click="visitWebsite">
      <template #trailing-action>
        Visit
        <ArrowUpRight class="size-4" />
      </template>
    </KTextField>
  </div>
</template>
