<script setup lang="ts">
import type { ProfileCollectionItem } from "@nuxt/content";

defineProps<{
  profile: ProfileCollectionItem;
}>();
</script>

<template>
  <div class="flex flex-col justify-between h-full" data-test="profile">
    <div class="space-y-3">
      <NuxtLinkLocale to="index">
        <h1 class="text-4xl sm:text-5xl font-extrabold shrink-0 lg:whitespace-nowrap">
          {{ profile.name }}
        </h1>
      </NuxtLinkLocale>
      <h2 class="text-xl sm:text-2xl font-bold">{{ profile.job }}</h2>
      <h3 v-gsap.animateText.slow>{{ profile.description }}</h3>
    </div>
    <NavBar class="invisible lg:visible" />
    <div class="flex gap-5 pt-3">
      <NuxtLink v-for="link in profile.links" :key="link.url" :to="link.url" target="_blank" data-test="social-link">
        <ProfileLinkIcon :icon="link.icon" :title="link.name" />
      </NuxtLink>
    </div>
  </div>
</template>
