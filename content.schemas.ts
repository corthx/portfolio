import { z } from "zod";

export const schemas = {
  profile: z.strictObject({
    name: z.string(),
    handle: z.string(),
    job: z.string(),
    description: z.string(),
    links: z.array(
      z.strictObject({
        name: z.string(),
        url: z.string(),
        icon: z.enum(["gitlab", "github", "linkedin", "bambu-lab", "email"]),
      }),
    ),
  }),
  experiences: z.strictObject({
    title: z.string(),
    company: z.string(),
    link: z.string().optional(),
    startDate: z.iso.date(),
    endDate: z.iso.date().optional(),
    role: z.string(),
    tags: z.array(z.string()).optional(),
  }),
  projects: z.strictObject({
    title: z.string(),
    company: z.string().optional(),
    link: z.string().optional(),
    date: z.iso.date(),
    summary: z.string(),
    description: z.string(),
    previewImage: z.strictObject({ src: z.string(), alt: z.string() }).optional(),
    tags: z.array(z.string()).optional(),
  }),
  projectsPreview: z.strictObject({
    projects: z.array(z.string()),
  }),
};
