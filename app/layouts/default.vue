<template>
  <div
    class="default-layout"
    style="min-height: 100vh; display: flex; flex-direction: column"
  >
    <UApp>
      <HeaderDefault />
      <UContainer>
        <NuxtPage />
      </UContainer>
      <FooterDefault />
    </UApp>
  </div>
</template>
<script setup lang="ts">
import HeaderDefault from "./HeaderDefault.vue";
import FooterDefault from "./FooterDefault.vue";
</script>
<style lang="scss"></style>
