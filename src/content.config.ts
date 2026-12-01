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
    date: z.coerce.date(),
    author: z.string().default('What is the Best'),
    topic: z.enum(['connect', 'relate', 'gather', 'build-up']),
    format: z.enum(['essay', 'story', 'video']).default('essay'),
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
  }),
});

export const collections = { stories };
