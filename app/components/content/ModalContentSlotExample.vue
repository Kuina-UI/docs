<script setup lang="ts">
import { KButton, KModal } from '@kuina-ui/vue'
import { Sparkles } from 'lucide-vue-next'
</script>

<template>
  <KModal size="sm" aria-label="Welcome to Kuina">
    <KButton label="Show welcome" variant="outline" color="gray" />
    <template #content="{ close }">
      <div class="flex flex-col items-center gap-3 px-6 py-8 text-center">
        <Sparkles class="size-8 text-primary" />
        <h2 class="text-lg/6 font-semibold">Welcome to Kuina</h2>
        <p class="text-muted">Connect a bank account to see your transactions here.</p>
        <KButton label="Get started" class="mt-2" @click="close" />
      </div>
    </template>
  </KModal>
</template>
