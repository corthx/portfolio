<script setup lang="ts">
import { faGithub, faGitlab, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope, type IconDefinition, type IconName } from "@fortawesome/free-solid-svg-icons";
import type { ProfileCollectionItem } from "@nuxt/content";

type ProfileIcon = ProfileCollectionItem["links"][number]["icon"];

const faBambuLab: IconDefinition = {
  prefix: "fak",
  iconName: "bambu-lab" as IconName,
  icon: [
    20,
    18,
    [],
    "",
    "M7.39 18h6.4V9.25L7.39 6.72ZM7.39 0v5.64l6.4 2.53V0ZM0 0v11.28l6.4-2.53V0ZM0 18h6.4V9.83L0 12.36ZM18.07.63v1.53l1.6-.62V.01Z",
  ],
};

const icons: Record<ProfileIcon, IconDefinition> = {
  gitlab: faGitlab,
  github: faGithub,
  linkedin: faLinkedin,
  "bambu-lab": faBambuLab,
  email: faEnvelope,
};

defineProps<{
  title: string;
  icon: ProfileIcon;
}>();
</script>

<template>
  <span class="sr-only">{{ title }}</span>
  <font-awesome
    class="text-2xl text-black-light dark:text-white-dark hover:text-black dark:hover:text-white"
    :icon="icons[icon]"
    :title="title"
  />
</template>
