<script setup lang="ts">
import type { ExperiencesCollectionItem } from "@nuxt/content";
import { CustomLink } from "#components";

withDefaults(
  defineProps<{
    experience: ExperiencesCollectionItem;
    fade?: boolean;
  }>(),
  {
    fade: false,
  },
);
</script>

<template>
  <div
    class="flex flex-col md:flex-row items-baseline gap-3 p-5 rounded-lg motion-safe:transition ease-in-out duration-200 text-black-light dark:text-white-dark hover:bg-black/5 dark:hover:bg-white/5"
    :class="{ 'opacity-50': fade }"
    data-test="experience"
  >
    <div class="md:w-1/4 text-xs tracking-wide uppercase shrink-0">
      <DateExperience :start-date="experience.startDate" :end-date="experience.endDate" />
    </div>
    <div class="flex flex-col gap-1 text-black dark:text-white">
      <component :is="experience.link ? CustomLink : 'strong'" class="font-bold" :to="experience.link" target="_blank">
        {{ experience.title }} · {{ experience.company }}
      </component>
      <div class="text-sm leading-relaxed text-black-light dark:text-white-dark space-y-2">
        <p v-for="paragraph in experience.role.split(/\n+/)" :key="paragraph">{{ paragraph }}</p>
      </div>
      <TagsList class="pt-2" :tags="experience.tags" />
    </div>
  </div>
</template>
