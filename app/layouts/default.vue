<template>
  <div
    class="default-layout"
    style="min-height: 100vh; display: flex; flex-direction: column"
  >
    <UApp>
      <header-default />
      <NuxtPage />
      <footer-default />
    </UApp>
  </div>
</template>
<script setup lang="ts">
import headerDefault from "./header-default.vue";
import footerDefault from "./footer-default.vue";
</script>
<style lang="scss"></style>
