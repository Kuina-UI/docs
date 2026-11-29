<script setup lang="ts">
import { KButton, KDrawer } from '@kuina-ui/vue'
import { Menu } from 'lucide-vue-next'
import { ref } from 'vue'

const isNavigationOpen = ref(false)
const navigationLinks = ['Dashboard', 'Transactions', 'Budgets', 'Reports']
</script>

<template>
  <div class="flex flex-wrap items-center gap-3">
    <KButton label="Menu" variant="ghost" color="gray" :leading-icon="Menu" square @click="isNavigationOpen = true" />
    <p class="text-sm text-muted">The navigation is {{ isNavigationOpen ? 'open' : 'closed' }}.</p>
  </div>
  <KDrawer v-model:open="isNavigationOpen" title="Kuina" side="start" size="sm">
    <template #body>
      <nav class="flex flex-col gap-1">
        <KButton
          v-for="navigationLink in navigationLinks"
          :key="navigationLink"
          :label="navigationLink"
          variant="ghost"
          color="gray"
          :pill="false"
          :ui="{ content: 'justify-start' }"
          @click="isNavigationOpen = false"
        />
      </nav>
    </template>
  </KDrawer>
</template>
