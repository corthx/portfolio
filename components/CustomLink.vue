<script setup lang="ts">
import type { NuxtLinkLocaleProps } from "#i18n";

// Vue casts omitted Boolean props to false, which would override NuxtLink's own defaults.
const props = withDefaults(defineProps<NuxtLinkLocaleProps>(), {
  external: undefined,
  noPrefetch: undefined,
  noRel: undefined,
  prefetch: undefined,
  replace: undefined,
  viewTransition: undefined,
});
</script>

<template>
  <NuxtLinkLocale
    v-bind="props"
    class="font-bold hover:text-primary-600 dark:hover:text-primary after:content-['\00a0↗'] after:inline-block motion-safe:hover:after:scale-110 motion-safe:hover:after:-translate-y-1 motion-safe:hover:after:translate-x-0.5 motion-safe:after:transition-transform after:ease-in-out after:duration-300"
  >
    <slot />
  </NuxtLinkLocale>
</template>
