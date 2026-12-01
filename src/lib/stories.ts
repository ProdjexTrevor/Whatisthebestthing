import { getCollection, type CollectionEntry } from 'astro:content';

export type Story = CollectionEntry<'stories'>;

/** All published stories, newest first. Drafts show only while running `npm run dev`. */
export async function getStories(filter?: (s: Story) => boolean): Promise<Story[]> {
  const all = await getCollection('stories', (s) => import.meta.env.DEV || !s.data.draft);
  return all
    .filter((s) => (filter ? filter(s) : true))
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export function minutesToRead(story: Story): number {
  const words = (story.body ?? '').trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 230));
}

const formatLabels = { essay: 'Essay', story: 'Story', activity: 'Activity', video: 'Video' } as const;

export function metaLine(story: Story): string {
  const label = formatLabels[story.data.format];
  return story.data.format === 'video' ? label : `${label} · ${minutesToRead(story)} min`;
}

export function formatDate(d: Date): string {
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}
