<script setup lang="ts">
import type { AboutCollectionItem } from "@nuxt/content";

defineProps<{
  about: AboutCollectionItem;
}>();
</script>

<template>
  <div data-test="about">
    <ContentRenderer class="space-y-5 leading-relaxed text-black-light dark:text-white-dark" :value="about" />
  </div>
</template>
