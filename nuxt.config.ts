import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  ssr: process.env.NUXT_CONFIG_SSR == "true" ? true : process.env.NUXT_CONFIG_SSR === "false" ? false : undefined,
  devtools: {
    enabled: true,
    timeline: {
      enabled: true,
    },
  },
  runtimeConfig: {
    public: {
      sentryDSN: "",
      mode: "development",
      version: process.env.NUXT_PUBLIC_VERSION || "development",
      baseUrl: process.env.NUXT_BASE_URL || "https://hervaud.fr",
      storyblokVersion: process.env.NUXT_STORYBLOK_VERSION || "published",
      unleashProxyUrl: process.env.NUXT_UNLEASH_PROXY_URL,
      unleashProxySecret: process.env.NUXT_UNLEASH_PROXY_CLIENT_KEY,
      i18n: {
        baseUrl: process.env.NUXT_BASE_URL || "https://hervaud.fr",
      },
    },
  },
  app: {
    head: {
      templateParams: {
        separator: "-",
      },
    },
  },
  modules: [
    "@nuxt/eslint",
    "@sentry/nuxt/module",
    "nuxt-gtag",
    "@storyblok/nuxt",
    "@nuxt/devtools",
    "@nuxtjs/sitemap",
    "@nuxtjs/robots",
    "@nuxt/fonts",
    "nuxt-anchorscroll",
    "@vueuse/nuxt",
    "@nuxt/image",
    "v-gsap-nuxt",
    "@nuxtjs/i18n",
    "@nuxtjs/color-mode",
    "nuxt-seo-utils",
    "@vesp/nuxt-fontawesome",
    "floating-vue/nuxt",
  ],
  devServer: {
    port: 4173,
  },
  typescript: {
    typeCheck: true,
  },
  vite: {
    plugins: [tailwindcss()],
  },
  css: ["~/assets/css/main.css"],
  sentry: {
    sourceMapsUploadOptions: {
      org: "hvconnect",
      project: "portfolio",
      authToken: process.env.NUXT_SENTRY_AUTH_TOKEN,
    },
    unstable_sentryBundlerPluginOptions: {
      release: {
        name: process.env.NUXT_SENTRY_RELEASE,
      },
    },
  },
  storyblok: {
    accessToken: process.env.NUXT_STORYBLOK_ACCESS_TOKEN,
    bridge: true,
    devtools: true,
  },
  image: {
    storyblok: {
      baseURL: "https://a.storyblok.com",
    },
  },
  site: {
    url: "https://hervaud.fr",
    name: "Corentin Hervaud",
  },
  sitemap: {
    urls: [
      {
        loc: "/resume.pdf",
        _sitemap: "en",
      },
      {
        loc: "/fr/cv.pdf",
        _sitemap: "fr",
      },
    ],
  },
  i18n: {
    locales: [
      {
        code: "en",
        language: "en",
        file: "en-US.ts",
      },
      {
        code: "fr",
        language: "fr",
        file: "fr-FR.ts",
      },
    ],
    defaultLocale: "en",
    strategy: "prefix_except_default",
    customRoutes: "meta",
    detectBrowserLanguage: {
      useCookie: true,
      redirectOn: "root",
      fallbackLocale: "en",
    },
  },
  colorMode: {
    fallback: "dark",
    storage: "cookie",
  },
  seo: {
    fallbackTitle: false,
  },
  sourcemap: {
    client: "hidden",
  },
  experimental: {
    // The default "automatic" only reloads on chunk errors during navigation;
    // this also recovers from a chunk that fails on the initial page load.
    emitRouteChunkError: "automatic-immediate",
  },
  compatibilityDate: "2024-12-19",
});
