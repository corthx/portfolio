<script setup lang="ts">
const { locale, locales } = useI18n();
</script>

<template>
  <div class="space-y-2">
    <p class="text-xs font-bold tracking-wide uppercase">{{ $t("language") }}</p>
    <div class="flex gap-1 rounded-lg bg-blue/12 dark:bg-blue/25 p-1">
      <SwitchLocalePathLink
        v-for="l in locales"
        :key="l.code"
        class="flex h-7 flex-1 items-center justify-center rounded-md text-sm uppercase transition-colors"
        :class="
          locale === l.code
            ? 'bg-blue-dark dark:bg-blue-light font-bold text-white dark:text-black'
            : 'hover:text-primary-600 dark:hover:text-primary'
        "
        :locale="l.code"
        :aria-current="locale === l.code ? 'true' : undefined"
        :data-test="`lang-${l.code}`"
      >
        {{ l.code }}
      </SwitchLocalePathLink>
    </div>
  </div>
</template>
