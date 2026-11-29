<script setup lang="ts">
import { KButton, KSidebar, type SidebarGroup } from '@kuina-ui/vue'
import { LayoutGrid, PanelLeft, PanelLeftClose, Receipt } from 'lucide-vue-next'
import { ref } from 'vue'

const isSidebarOpened = ref(true)

const sidebarGroups: SidebarGroup[] = [
  {
    label: 'Dashboards',
    items: [
      { label: 'Overview', icon: LayoutGrid, href: '#', active: true },
      { label: 'Bills', icon: Receipt, href: '#' },
    ],
  },
]
</script>

<template>
  <div class="relative h-80 w-full overflow-hidden rounded-2xl border border-line bg-canvas">
    <KSidebar v-model:opened="isSidebarOpened" :groups="sidebarGroups" contained />
    <div
      class="ms-sidebar-collapsed-width h-full p-6 transition-[margin] duration-200 ease-out peer-data-[sidebar=opened]:ms-64 2xl:peer-data-[sidebar=opened]:ms-72"
    >
      <KButton
        :label="isSidebarOpened ? 'Collapse the sidebar' : 'Open the sidebar'"
        variant="outline"
        color="gray"
        square
        :leading-icon="isSidebarOpened ? PanelLeftClose : PanelLeft"
        @click="isSidebarOpened = !isSidebarOpened"
      />
    </div>
  </div>
</template>
