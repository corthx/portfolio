<script setup lang="ts">
defineProps<{
  displayLanguageSwitcher: boolean;
  displayThemeSwitcher: boolean;
}>();

const show = useState("show-popup", () => false);
const toggle = () => {
  show.value = !show.value;
};
</script>

<template>
  <div
    class="fixed top-1/2 left-0 -translate-y-1/2 -translate-x-40 flex items-center hover:translate-x-0 has-focus-visible:translate-x-0 motion-safe:transition-transform ease-in-out duration-200 z-10"
    :class="{ 'translate-x-0': show }"
  >
    <div
      class="w-40 space-y-4 rounded-r-2xl border-2 border-l-0 border-black dark:border-blue bg-white dark:bg-[#17152f] p-4 shadow-xl"
      data-test="popup"
    >
      <LocaleSwitcher v-if="displayLanguageSwitcher" />
      <ColorScheme>
        <ThemeSwitcher :show="displayThemeSwitcher" />
      </ColorScheme>
    </div>
    <AnimatedEyes class="cursor-pointer" data-test="eyes" @click="toggle" />
  </div>
</template>
