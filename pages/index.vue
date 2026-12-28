<script setup lang="ts">
import { useFlag } from "@unleash/proxy-client-vue";

const focusedExperience = ref<string | undefined>(undefined);
const displayResumeButton = ref<boolean>(false);
const displayProjectsArchiveButton = ref<boolean>(false);

const { locale } = useI18n();

const lang = locale.value;
const { data: profile } = await useAsyncData(`profile-${lang}`, () =>
  queryCollection("profile").where("stem", "=", `${lang}/profile`).first(),
);
const { data: about } = await useAsyncData(`about-${lang}`, () =>
  queryCollection("about").where("stem", "=", `${lang}/about`).first(),
);
const { data: experiences } = await useAsyncData(`experiences-${lang}`, () =>
  queryCollection("experiences").where("stem", "LIKE", `${lang}/%`).order("startDate", "DESC").all(),
);
const { data: projectsPreview } = await useAsyncData(`projects-preview-${lang}`, async () => {
  const preview = await queryCollection("projectsPreview").first();
  const stems = preview?.projects.map((slug) => `${lang}/projects/${slug}`) ?? [];
  const projects = await queryCollection("projects").where("stem", "IN", stems).all();

  return projects.sort((a, b) => stems.indexOf(a.stem) - stems.indexOf(b.stem));
});

const resumeFile = computed(() => {
  switch (locale.value) {
    case "fr":
      return "/fr/cv.pdf";
    case "en":
    default:
      return "/resume.pdf";
  }
});

onMounted(() => {
  const displayResumeButtonFlag = useFlag("display-resume");
  const displayProjectsArchiveButtonFlag = useFlag("display-projects-archive");

  watchEffect(() => {
    displayResumeButton.value = displayResumeButtonFlag.value;
  });
  watchEffect(() => {
    displayProjectsArchiveButton.value = displayProjectsArchiveButtonFlag.value;
  });
});
</script>

<template>
  <div class="gap-24 px-10 max-w-(--breakpoint-xl) lg:flex lg:justify-between lg:items-start min-h-screen xl:container">
    <ProfileSection v-if="profile" class="pt-20 lg:sticky lg:top-0 lg:py-28 lg:h-screen" :profile="profile" />
    <div class="pb-28 flex flex-col gap-8 *:pt-16 lg:*:pt-28">
      <section v-if="about" id="about">
        <SectionTitle anchor="about" />
        <AboutSection :about="about" />
      </section>
      <section v-if="experiences" id="experience">
        <SectionTitle anchor="experience" />
        <div class="flex flex-col gap-3 -m-5">
          <ExperienceItem
            v-for="experience in experiences"
            :key="experience.id"
            :experience="experience"
            :fade="focusedExperience !== undefined && focusedExperience !== experience.id"
            @mouseover="focusedExperience = experience.id"
            @mouseleave="focusedExperience = undefined"
          />
          <CustomLink
            v-if="displayResumeButton"
            class="self-start mx-5 my-3 inline-block first-letter:uppercase"
            :to="resumeFile"
            target="_blank"
            >{{ $t("seeResume") }}</CustomLink
          >
        </div>
      </section>
      <section v-if="projectsPreview" id="projects">
        <SectionTitle anchor="projects" />
        <div class="flex flex-col gap-3 -m-5">
          <ProjectsPreview :projects="projectsPreview" />
          <CustomLink
            v-if="displayProjectsArchiveButton"
            class="self-start mx-5 my-3 inline-block first-letter:uppercase"
            to="/projects"
            data-test="projects-archive-button"
            >{{ $t("seeProjectsArchive") }}</CustomLink
          >
        </div>
      </section>
    </div>
  </div>
</template>
