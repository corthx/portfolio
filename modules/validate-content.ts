import { globSync, readFileSync } from "node:fs";
import { basename, join } from "node:path";
import { defineNuxtModule, useLogger } from "nuxt/kit";
import { parse } from "yaml";
import type { ZodType } from "zod";
import { schemas } from "../content.schemas";

const findMissingTranslations = (contentDir: string, locales: string[]) => {
  const filesByLocale = locales.map((locale) => ({
    locale,
    files: new Set(globSync("**/*.{yml,md}", { cwd: join(contentDir, locale) })),
  }));
  const allFiles = new Set(filesByLocale.flatMap(({ files }) => [...files]));

  return filesByLocale.flatMap(({ locale, files }) =>
    [...allFiles].filter((file) => !files.has(file)).map((file) => `${file}: missing in ${locale}`),
  );
};

const findUnknownPreviews = (contentDir: string) => {
  const { data } = schemas.projectsPreview.safeParse(
    parse(readFileSync(join(contentDir, "projects-preview.yml"), "utf8")),
  );
  const projects = new Set(globSync("*/projects/*.yml", { cwd: contentDir }).map((file) => basename(file, ".yml")));

  return (data?.projects ?? [])
    .filter((project) => !projects.has(project))
    .map((project) => `projects-preview.yml: unknown project "${project}"`);
};

export default defineNuxtModule({
  meta: { name: "validate-content" },
  setup(_options, nuxt) {
    const logger = useLogger("validate-content");
    const errors: string[] = [];
    const unparsedFiles = new Set<string>();
    let isBuilt = false;

    // Remove both file hooks once Nuxt Content validates files itself: https://github.com/nuxt/content/issues/3351
    nuxt.hook("content:file:beforeParse", ({ file }) => {
      unparsedFiles.add(file.id);
    });

    nuxt.hook("content:file:afterParse", ({ file, content, collection }) => {
      unparsedFiles.delete(file.id);
      const schema = (schemas as Record<string, ZodType>)[collection.name];
      if (!schema) return;

      const { id, stem: _stem, extension: _extension, meta, __metadata, ...fields } = content;
      // Added to every entry by the sitemap module.
      delete fields.sitemap;
      // Nuxt Content fills a missing title from the file name.
      if (!/^title:/m.test(String(file.body))) delete fields.title;

      const { error } = schema.safeParse({ ...fields, ...(meta as object) });
      if (!error) return;

      const fileErrors = error.issues.map(({ path, message }) => `${id}: ${[...path, message].join(": ")}`);
      if (isBuilt) {
        logger.error(fileErrors.join("\n"));
        return;
      }
      errors.push(...fileErrors);
      // Throwing keeps the file out of the cache, but Nuxt Content only logs it.
      throw new Error("it does not match its schema");
    });

    nuxt.hook("modules:done", () => {
      isBuilt = true;
      if (nuxt.options._prepare) return;

      const contentDir = join(nuxt.options.rootDir, "content");
      const locales = (nuxt.options.i18n?.locales ?? []).map((locale) =>
        typeof locale === "string" ? locale : locale.code,
      );
      errors.push(
        ...[...unparsedFiles].map((id) => `${id}: could not be parsed`),
        ...findMissingTranslations(contentDir, locales),
        ...findUnknownPreviews(contentDir),
      );
      if (errors.length) throw new Error(`Invalid content:\n${errors.sort().join("\n")}`);
    });
  },
});
