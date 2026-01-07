<template>
  <UHeader toggle-side="left" mode="modal" to="/">
    <template #title>
      <Logo class="h-6 w-auto" />
      <p>WhoisBLOG</p>
    </template>

    <UNavigationMenu :items="items" />

    <template #right>
      <UColorModeSwitch />
    </template>
    <template #body>
      <UNavigationMenu :items="items" orientation="vertical" class="-mx-2.5" />
    </template>
  </UHeader>
</template>

<script setup lang="ts">
import type { NavigationMenuItem } from "@nuxt/ui";

const route = useRoute();

const items = computed<NavigationMenuItem[]>(() => [
  {
    label: "Blogs",
    to: "/docs/getting-started",
    active: route.path.startsWith("/docs/getting-started"),
  },
  {
    label: "Projects",
    to: "/docs/components",
    active: route.path.startsWith("/docs/components"),
  },
  {
    label: "About",
    to: "https://go.nuxt.com/figma-ui",
    target: "_blank",
  },
  {
    label: "Updates",
    to: "https://github.com/nuxt/ui/releases",
    target: "_blank",
  },
]);
</script>

<style lang="scss" scoped>
.mode-btn {
  margin-left: 2rem;
}
</style>
