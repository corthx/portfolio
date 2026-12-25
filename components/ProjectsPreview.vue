<script setup lang="ts">
import type { ProjectsCollectionItem } from "@nuxt/content";

defineProps<{
  projects: ProjectsCollectionItem[];
}>();

const focusedProject = ref<string | undefined>(undefined);
</script>

<template>
  <ProjectItem
    v-for="project in projects"
    :key="project.id"
    :project="project"
    :fade="focusedProject !== undefined && focusedProject !== project.id"
    @mouseover="focusedProject = project.id"
    @mouseleave="focusedProject = undefined"
  />
</template>
