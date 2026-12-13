<script setup lang="ts">
import { KMenu, KSwitch, type MenuEntry } from '@kuina-ui/vue'
import { Copy, Ellipsis, Pencil, Trash2 } from 'lucide-vue-next'
import { computed, ref } from 'vue'

const isAdministrator = ref(false)

const transactionMenuItems = computed<MenuEntry[]>(() => [
  { label: 'Edit', icon: Pencil },
  { label: 'Duplicate', icon: Copy },
  { separator: true },
  { label: 'Delete', icon: Trash2, color: 'danger', visible: isAdministrator.value },
])
</script>

<template>
  <div class="flex flex-wrap items-center gap-4">
    <KMenu
      label="Transaction actions"
      :items="transactionMenuItems"
      :trigger="{ variant: 'outline', leadingIcon: Ellipsis, square: true }"
      width="sm"
    />
    <KSwitch v-model="isAdministrator" label="Signed in as an administrator" />
  </div>
</template>
