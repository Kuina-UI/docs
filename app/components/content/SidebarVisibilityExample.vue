<script setup lang="ts">
import { KSidebar, KSwitch, type SidebarGroup } from '@kuina-ui/vue'
import { ChartColumn, LayoutGrid, Receipt, Settings, Users } from 'lucide-vue-next'
import { computed, ref } from 'vue'

const isAdministrator = ref(false)

const sidebarGroups = computed<SidebarGroup[]>(() => [
  {
    label: 'Dashboards',
    items: [
      { label: 'Overview', icon: LayoutGrid, href: '#', active: true },
      { label: 'Bills', icon: Receipt, href: '#' },
      {
        label: 'Reports',
        icon: ChartColumn,
        items: [
          { label: 'Monthly summary', href: '#' },
          { label: 'Payroll', href: '#', visible: isAdministrator.value },
        ],
      },
    ],
  },
  {
    label: 'Administration',
    visible: isAdministrator.value,
    items: [
      { label: 'Members', icon: Users, href: '#' },
      { label: 'Billing settings', icon: Settings, href: '#' },
    ],
  },
])
</script>

<template>
  <div class="relative h-110 w-full overflow-hidden rounded-2xl border border-line bg-canvas">
    <KSidebar :groups="sidebarGroups" opened contained />
    <div class="ms-64 h-full p-6 2xl:ms-72">
      <KSwitch v-model="isAdministrator" label="Signed in as an administrator" />
    </div>
  </div>
</template>
