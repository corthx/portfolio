<script setup lang="ts">
import type { ProjectsCollectionItem } from "@nuxt/content";
import { CustomLink } from "#components";

withDefaults(
  defineProps<{
    project: ProjectsCollectionItem;
    fade?: boolean;
  }>(),
  {
    fade: false,
  },
);
</script>

<template>
  <div
    class="flex flex-col-reverse md:flex-row items-start gap-3 p-5 rounded-lg text-black-light dark:text-white-dark hover:bg-black/5 dark:hover:bg-white/5"
    :class="{ 'opacity-50': fade }"
    data-test="project"
  >
    <div class="md:w-1/4 text-sm uppercase shrink-0 p-2">
      <NuxtImg
        v-if="project.previewImage"
        class="border-black-light dark:border-white-dark border rounded-sm"
        :src="project.previewImage.src"
        :alt="project.previewImage.alt"
        format="webp"
        quality="50"
        placeholder
      />
    </div>
    <div class="flex flex-col gap-1 text-black dark:text-white">
      <component :is="project.link ? CustomLink : 'strong'" class="font-bold" :to="project.link" target="_blank">
        {{ project.title }}
      </component>
      <div class="text-sm text-black-light dark:text-white-dark whitespace-pre-line">
        {{ project.description }}
      </div>
      <TagsList :tags="project.tags" />
    </div>
  </div>
</template>
