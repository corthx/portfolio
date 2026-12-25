<script setup lang="ts">
import { faDisplay, faMoon, faSun } from "@fortawesome/free-solid-svg-icons";

withDefaults(
  defineProps<{
    show?: boolean;
  }>(),
  {
    show: true,
  },
);

const colorMode = useColorMode();
const themes = [
  { name: "system", icon: faDisplay },
  { name: "light", icon: faSun },
  { name: "dark", icon: faMoon },
];
</script>

<template>
  <div v-if="show" class="space-y-2">
    <p class="text-xs font-bold tracking-wide uppercase">{{ $t("theme.theme") }}</p>
    <div class="flex gap-1 rounded-lg bg-blue/12 dark:bg-blue/25 p-1">
      <button
        v-for="{ name, icon } in themes"
        :key="name"
        class="flex h-7 flex-1 cursor-pointer items-center justify-center rounded-md text-sm transition-colors"
        :class="
          colorMode.preference === name
            ? 'bg-blue-dark dark:bg-blue-light text-white dark:text-black'
            : 'hover:text-primary-600 dark:hover:text-primary'
        "
        :aria-label="$t(`theme.${name}`)"
        :aria-pressed="colorMode.preference === name"
        :title="$t(`theme.${name}`)"
        :data-test="`theme-${name}`"
        type="button"
        @click="colorMode.preference = name"
      >
        <font-awesome :icon="icon" />
      </button>
    </div>
  </div>
</template>
