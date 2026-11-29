<script setup lang="ts">
import { KSidebar, KSidebarProfile, type MenuEntry, type SidebarGroup } from '@kuina-ui/vue'
import {
  ArrowLeftRight,
  CalendarDays,
  ChartPie,
  CircleUser,
  LayoutGrid,
  LogOut,
  Receipt,
  Settings,
  Sparkles,
} from 'lucide-vue-next'

const { resolvePublicFileUrl } = usePublicFileUrl()

const sidebarGroups: SidebarGroup[] = [
  {
    label: 'Dashboards',
    items: [
      { label: 'Overview', icon: LayoutGrid, href: '#', active: true },
      { label: 'Transactions', icon: ArrowLeftRight, href: '#' },
      { label: 'Calendar', icon: CalendarDays, href: '#' },
    ],
  },
  {
    label: 'Money',
    items: [
      { label: 'Budget', icon: ChartPie, href: '#' },
      { label: 'Bills', icon: Receipt, href: '#' },
    ],
  },
  {
    label: 'Tools & Settings',
    items: [{ label: 'Assistant', icon: Sparkles, href: '#' }],
  },
]

const profileItems: MenuEntry[] = [
  { label: 'Your profile', icon: CircleUser, href: '#' },
  { label: 'Settings', icon: Settings },
  { separator: true },
  { label: 'Log out', icon: LogOut, color: 'danger' },
]
</script>

<template>
  <div class="relative h-120 w-full overflow-hidden rounded-2xl border border-line bg-canvas">
    <KSidebar :groups="sidebarGroups" contained>
      <template #header>
        <img :src="resolvePublicFileUrl('/kuina-logo-light.svg')" alt="Kuina" class="hidden size-7 light:block" />
        <img :src="resolvePublicFileUrl('/kuina-logo-dark.svg')" alt="Kuina" class="hidden size-7 dark:block" />
      </template>
      <template #footer>
        <KSidebarProfile
          name="Avery Collins"
          email="avery.collins@example.com"
          :image-url="resolvePublicFileUrl('/avatars/avery-collins.webp')"
          :items="profileItems"
        />
      </template>
    </KSidebar>
    <div class="ms-sidebar-collapsed-width h-full p-6">
      <div
        class="h-full rounded-lg border border-dashed border-line bg-[repeating-linear-gradient(-45deg,currentColor_0_1px,transparent_1px_10px)] light:text-stone-950/10 dark:text-white/10"
      />
    </div>
  </div>
</template>
