import { z } from "zod";
import type { LexicalNode } from "./types.ts";

const lexicalNodeSchema: z.ZodType<LexicalNode> = z.lazy(() =>
  z.object({
    type: z.string(),
    text: z.string().optional(),
    format: z.union([z.string(), z.number()]).optional(),
    tag: z.string().optional(),
    listType: z.string().optional(),
    url: z.string().optional(),
    fields: z
      .object({
        url: z.string().nullable().optional(),
        newTab: z.boolean().nullable().optional(),
        linkType: z.string().nullable().optional(),
      })
      .optional(),
    relationTo: z.string().optional(),
    value: z.unknown().optional(),
    children: z.array(lexicalNodeSchema).optional(),
  }),
);

export const lexicalRichTextSchema = z.object({
  root: z.object({
    type: z.literal("root"),
    children: z.array(lexicalNodeSchema),
  }),
});

const mediaSizeSchema = z.object({
  url: z.string(),
  width: z.number().nullable().optional(),
  height: z.number().nullable().optional(),
  mimeType: z.string().optional(),
});

export const mediaSchema = z.object({
  id: z.union([z.number(), z.string()]),
  url: z.string().nullable().optional(),
  alt: z.string().nullable().optional(),
  width: z.number().nullable().optional(),
  height: z.number().nullable().optional(),
  caption: lexicalRichTextSchema.nullable().optional(),
  sizes: z.record(z.string(), mediaSizeSchema).nullable().optional(),
  blurDataURL: z.string().nullable().optional(),
});

const relationValueSchema = z.union([
  z.number(),
  z.string(),
  z.object({
    id: z.union([z.number(), z.string()]).optional(),
    slug: z.string().nullable().optional(),
    title: z.string().nullable().optional(),
  }),
]);

const payloadLinkSchema = z.object({
  type: z.string().nullable().optional(),
  url: z.string().nullable().optional(),
  label: z.string().nullable().optional(),
  newTab: z.boolean().nullable().optional(),
  appearance: z.string().nullable().optional(),
  doc: z
    .object({
      relationTo: z.string().optional(),
      value: relationValueSchema.optional(),
    })
    .nullable()
    .optional(),
  reference: z
    .object({
      relationTo: z.string().optional(),
      value: relationValueSchema.optional(),
    })
    .nullable()
    .optional(),
});

export const linkEntrySchema = z.object({
  id: z.string().optional(),
  link: payloadLinkSchema.nullable().optional(),
});

export type LinkEntry = z.infer<typeof linkEntrySchema>;
export type PayloadMedia = z.infer<typeof mediaSchema>;

export const heroSchema = z.object({
  type: z.string().nullable().optional(),
  richText: lexicalRichTextSchema.nullable().optional(),
  links: z.array(linkEntrySchema).nullable().optional(),
  media: mediaSchema.nullable().optional(),
});

const columnSchema = z.object({
  size: z.string().nullable().optional(),
  richText: lexicalRichTextSchema.nullable().optional(),
  enableLink: z.boolean().nullable().optional(),
  link: payloadLinkSchema.nullable().optional(),
});

const contentBlockSchema = z.object({
  blockType: z.literal("content"),
  blockName: z.string().nullable().optional(),
  columns: z.array(columnSchema).default([]),
});

const mediaBlockSchema = z.object({
  blockType: z.literal("mediaBlock"),
  blockName: z.string().nullable().optional(),
  media: mediaSchema.nullable().optional(),
});

const selectedDocSchema = z.object({
  relationTo: z.string().optional(),
  value: z.union([
    z.number(),
    z.string(),
    z.object({
      id: z.union([z.number(), z.string()]).optional(),
      title: z.string().nullable().optional(),
      slug: z.string().nullable().optional(),
      description: z.string().nullable().optional(),
      summary: z.string().nullable().optional(),
      image: mediaSchema.nullable().optional(),
    }),
  ]),
});

const archiveBlockSchema = z.object({
  blockType: z.literal("archive"),
  blockName: z.string().nullable().optional(),
  introContent: lexicalRichTextSchema.nullable().optional(),
  populateBy: z.string().nullable().optional(),
  relationTo: z.union([z.string(), z.array(z.string())]).nullable().optional(),
  limit: z.number().nullable().optional(),
  selectedDocs: z.array(selectedDocSchema).nullable().optional(),
});

const ctaBlockSchema = z.object({
  blockType: z.literal("cta"),
  blockName: z.string().nullable().optional(),
  richText: lexicalRichTextSchema.nullable().optional(),
  links: z.array(linkEntrySchema).nullable().optional(),
});

export const knownBlockSchema = z.discriminatedUnion("blockType", [
  contentBlockSchema,
  mediaBlockSchema,
  archiveBlockSchema,
  ctaBlockSchema,
]);

export type KnownBlock = z.infer<typeof knownBlockSchema>;

export const payloadPageSchema = z.object({
  id: z.union([z.number(), z.string()]),
  title: z.string(),
  slug: z.string(),
  hero: heroSchema.nullable().optional(),
  layout: z.array(z.unknown()).default([]),
  meta: z
    .object({
      title: z.string().nullable().optional(),
      description: z.string().nullable().optional(),
      image: mediaSchema.nullable().optional(),
    })
    .nullable()
    .optional(),
});

export type PayloadPageDoc = z.infer<typeof payloadPageSchema>;

export const payloadPageResponseSchema = z.object({
  docs: z.array(z.unknown()).min(1),
});
