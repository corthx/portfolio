import { defineCollection, defineContentConfig } from "@nuxt/content";
import { schemas } from "./content.schemas";

export default defineContentConfig({
  collections: {
    profile: defineCollection({
      type: "data",
      source: "*/profile.yml",
      schema: schemas.profile,
    }),
    about: defineCollection({
      type: "page",
      source: "*/about.md",
    }),
    experiences: defineCollection({
      type: "data",
      source: "*/experiences/*.yml",
      schema: schemas.experiences,
    }),
    projects: defineCollection({
      type: "data",
      source: "*/projects/*.yml",
      schema: schemas.projects,
    }),
    projectsPreview: defineCollection({
      type: "data",
      source: "projects-preview.yml",
      schema: schemas.projectsPreview,
    }),
  },
});
