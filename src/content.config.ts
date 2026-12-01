import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Every essay, story and video is one Markdown file in src/content/stories/.
// The file name becomes the web address: my-first-story.md -> /read/my-first-story/
const stories = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/stories' }),
  schema: z.object({
    title: z.string(),
    // One-sentence summary shown under the title and on cards.
    dek: z.string(),

    // --- Search (see brain/07-seo.md) ---
    // The main search phrase this piece should be found for, e.g. "how to host a simple dinner party".
    keyword: z.string().optional(),
    // Title shown in Google results and browser tabs, if different from `title`. Under 60 characters.
    seoTitle: z.string().max(60, 'seoTitle should be under 60 characters').optional(),
    // The summary shown under the link in Google results. 120–155 characters. Falls back to `dek`.
    description: z.string().max(160, 'description should be under 160 characters').optional(),

    date: z.coerce.date(),
    // Set when you make a real update to a published piece.
    updated: z.coerce.date().optional(),
    author: z.string().default('What is the Best'),
    topic: z.enum(['connect', 'relate', 'gather', 'build-up']),
    format: z.enum(['essay', 'story', 'activity', 'video']).default('essay'),
    // For videos: a YouTube or Vimeo *embed* URL.
    video: z.string().url().optional(),
    // Optional cover photo: put the file in public/images/ and write "/images/name.jpg".
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    // The "Try it this week" prompt at the end of the piece.
    tryIt: z.string().optional(),
    // Pin to the top of the homepage.
    featured: z.boolean().default(false),
    // Drafts are hidden from the live site.
    draft: z.boolean().default(false),
  }).refine((d) => !d.cover || !!d.coverAlt, {
    message: 'Add coverAlt (a short description of the photo) whenever you add a cover',
    path: ['coverAlt'],
  }),
});

export const collections = { stories };
