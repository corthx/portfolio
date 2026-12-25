<script setup lang="ts">
defineProps<{
  anchor: string;
}>();
</script>

<template>
  <h2 class="mb-8 text-sm font-bold tracking-widest uppercase text-black dark:text-white lg:sr-only">
    {{ $t(`anchors.${anchor}`) }}
  </h2>
</template>
