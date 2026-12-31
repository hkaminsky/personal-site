import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Reads every date as UTC, so it shows the same day wherever the site is built.
// "2023-03-01" is already UTC, but "Mar 1 2023" would use the computer's time zone.
const date = z.preprocess(
  (value) => typeof value === "string" && !/^\d{4}-\d{2}-\d{2}/.test(value) ? `${value} UTC` : value,
  z.coerce.date(),
);

const blog = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date,
    draft: z.boolean().optional()
  }),
});

const work = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/work" }),
  schema: z.object({
    company: z.string(),
    role: z.string(),
    dateStart: date,
    dateEnd: z.union([date, z.string()]),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date,
    draft: z.boolean().optional(),
    demoURL: z.string().optional(),
    repoURL: z.string().optional()
  }),
});

const awards = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/awards" }),
  schema: z.object({
    title: z.string(),
    organization: z.string(),
    date,
    categories: z.array(z.string()).optional(),
    project: z.string().optional(),
    awards: z.array(z.string()).optional(),
    links: z.array(z.object({
      label: z.string(),
      url: z.string()
    })).optional(),
  }),
});

export const collections = { blog, work, projects, awards };
