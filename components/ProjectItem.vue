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
    class="flex flex-col-reverse md:flex-row items-start gap-4 md:gap-3 p-5 rounded-lg motion-safe:transition ease-in-out duration-200 text-black-light dark:text-white-dark hover:bg-black/5 dark:hover:bg-white/5"
    :class="{ 'opacity-50': fade }"
    data-test="project"
  >
    <div class="w-full md:w-1/4 md:pt-1 md:pr-3 shrink-0">
      <NuxtImg
        v-if="project.previewImage"
        class="w-full aspect-video border-blue/40 border rounded-md"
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
      <div class="text-sm leading-relaxed text-black-light dark:text-white-dark space-y-2">
        <p v-for="paragraph in project.description.split(/\n+/)" :key="paragraph">{{ paragraph }}</p>
      </div>
      <TagsList class="pt-2" :tags="project.tags" />
    </div>
  </div>
</template>
