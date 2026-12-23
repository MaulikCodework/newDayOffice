import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Every field here must match a field in public/admin/config.yml,
// otherwise the CMS and the site will disagree.

const crop = z.object({
  w: z.string(),
  h: z.string(),
  l: z.string(),
  t: z.string(),
});

const logo = z.object({
  image: z.string(),
  alt: z.string(),
  width: z.coerce.number(),
  // Optional: crop copied from Figma (percent values, e.g. "200%")
  crop: crop.optional(),
});

const logoRows = z.array(
  z.object({
    gap: z.coerce.number().default(60),
    logos: z.array(logo),
  }),
);

const pages = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/pages" }),
  schema: z.object({
    seoTitle: z.string(),
    seoDescription: z.string().optional(),
    hero: z
      .object({
        heading: z.string(),
        ctaLabel: z.string(),
        ctaHoverLabel: z.string(),
        ctaUrl: z.string(),
        subheading: z.string(),
        leadText: z.string(),
        leadHighlight: z.string(),
        body: z.string(),
      })
      .optional(),
    story: z
      .object({
        heading: z.string(),
        text: z.string(),
        buttonLabel: z.string(),
        buttonHoverLabel: z.string(),
        buttonUrl: z.string(),
        tagline: z.string(),
        videoUrl: z.string().optional(),
        videoTitle: z.string().optional(),
        videoPoster: z.string().optional(),
        groupPhoto: z.string(),
        groupPhotoAlt: z.string(),
      })
      .optional(),
    team: z.object({ heading: z.string() }).optional(),
    partners: z
      .object({
        heading: z.string(),
        subheading: z.string(),
        rows: logoRows,
      })
      .optional(),
    causes: z
      .object({
        heading: z.string(),
        subheading: z.string(),
        rows: logoRows,
      })
      .optional(),
  }),
});

const team = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/team" }),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    photo: z.string().optional(),
    // Figma crop of the photo. "crop" = normal state, "cropHover" = hover state.
    crop: crop.optional(),
    cropHover: crop.optional(),
    bio: z.string(),
    profileUrl: z.string().default("#"),
    linkedin: z.string().default("#"),
    order: z.coerce.number().default(100),
  }),
});

const settings = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/settings" }),
  schema: z.object({
    siteName: z.string(),
    navigation: z.array(z.object({ label: z.string(), url: z.string() })),
    copyrightText: z.string(),
    creditText: z.string(),
    creditLinkLabel: z.string(),
    creditLinkUrl: z.string(),
  }),
});

export const collections = { pages, team, settings };
