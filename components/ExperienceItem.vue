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
    class="flex flex-col md:flex-row items-baseline gap-3 p-5 rounded-lg text-black-light dark:text-white-dark hover:bg-black/5 dark:hover:bg-white/5"
    :class="{ 'opacity-50': fade }"
    data-test="experience"
  >
    <div class="md:w-1/4 text-sm uppercase shrink-0">
      <DateExperience :start-date="experience.startDate" :end-date="experience.endDate" />
    </div>
    <div class="flex flex-col gap-1 text-black dark:text-white">
      <component :is="experience.link ? CustomLink : 'strong'" class="font-bold" :to="experience.link" target="_blank">
        {{ experience.title }} · {{ experience.company }}
      </component>
      <div class="text-sm text-black-light dark:text-white-dark whitespace-pre-line">
        {{ experience.role }}
      </div>
      <TagsList :tags="experience.tags" />
    </div>
  </div>
</template>
