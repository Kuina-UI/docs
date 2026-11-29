<script setup lang="ts">
import { KSidebar, type SidebarGroup } from '@kuina-ui/vue'
import { ArrowLeftRight, ChartColumn, LayoutGrid, PiggyBank, Receipt } from 'lucide-vue-next'

const sidebarGroups: SidebarGroup[] = [
  {
    label: 'Dashboards',
    items: [
      { label: 'Overview', icon: LayoutGrid, href: '#' },
      { label: 'Transactions', icon: ArrowLeftRight, href: '#', badge: 12 },
      { label: 'Bills', icon: Receipt, href: '#', badge: 3, badgeColor: 'danger' },
    ],
  },
  {
    label: 'Analytics',
    items: [
      {
        label: 'Reports',
        icon: ChartColumn,
        items: [
          { label: 'Monthly summary', href: '#', active: true },
          { label: 'Cash flow', href: '#' },
          { label: 'Tax report', href: '#', badge: 'New', badgeColor: 'discovery' },
        ],
      },
      {
        label: 'Planning',
        icon: PiggyBank,
        items: [
          { label: 'Funds', href: '#' },
          { label: 'Debts', href: '#' },
        ],
      },
    ],
  },
]
</script>

<template>
  <div class="relative h-110 w-full overflow-hidden rounded-2xl border border-line bg-canvas">
    <KSidebar :groups="sidebarGroups" opened contained />
    <div class="ms-64 h-full p-6 2xl:ms-72">
      <div
        class="h-full rounded-lg border border-dashed border-line bg-[repeating-linear-gradient(-45deg,currentColor_0_1px,transparent_1px_10px)] light:text-stone-950/10 dark:text-white/10"
      />
    </div>
  </div>
</template>
