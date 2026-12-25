<script setup lang="ts">
defineProps<{
  href: string;
}>();
</script>

<template>
  <CustomLink class="text-black dark:text-white whitespace-nowrap" :to="href" target="_blank"><slot /></CustomLink>
</template>
