<script setup lang="ts">
import type { ProfileCollectionItem } from "@nuxt/content";

defineProps<{
  profile: ProfileCollectionItem;
}>();
</script>

<template>
  <div class="flex flex-col justify-between h-full" data-test="profile">
    <div class="space-y-3">
      <p class="-mt-8 font-mono text-sm dark:text-mint" data-test="handle">~/{{ profile.handle }} $ whoami</p>
      <NuxtLinkLocale to="index">
        <h1
          class="w-fit bg-linear-to-r/oklch dark:bg-linear-to-r/oklab from-[#d9489f] from-30% dark:from-0% to-blue dark:from-mint dark:via-primary dark:to-[#7b8cff] bg-clip-text text-transparent motion-safe:bg-size-[200%_100%] motion-safe:animate-gradient text-3xl sm:text-5xl font-extrabold shrink-0 lg:whitespace-nowrap"
        >
          {{ profile.name }}
        </h1>
      </NuxtLinkLocale>
      <p class="text-xl sm:text-2xl font-medium text-blue-dark dark:text-mint">{{ profile.job }}</p>
      <p v-gsap.animateText.slow>{{ profile.description }}</p>
    </div>
    <NavBar class="hidden lg:flex" />
    <div class="flex gap-5 pt-8">
      <NuxtLink v-for="link in profile.links" :key="link.url" :to="link.url" target="_blank" data-test="social-link">
        <ProfileLinkIcon :icon="link.icon" :title="link.name" />
      </NuxtLink>
    </div>
  </div>
</template>
