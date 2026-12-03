import { getCollection, type CollectionEntry } from 'astro:content';

export type Story = CollectionEntry<'stories'>;

/** Today's date in Kansas City, as YYYY-MM-DD. */
export function todayInKC(now = new Date()): string {
  return now.toLocaleDateString('en-CA', { timeZone: 'America/Chicago' });
}

/** A post is live when it isn't a draft and its date has arrived (Kansas City time). */
export function isLive(s: Story, today = todayInKC()): boolean {
  return !s.data.draft && s.data.date.toISOString().slice(0, 10) <= today;
}

/** True for posts that are finished but dated in the future: they go live on their date. */
export function isScheduled(s: Story, today = todayInKC()): boolean {
  return !s.data.draft && s.data.date.toISOString().slice(0, 10) > today;
}

/**
 * All live stories, newest first. While running `npm run dev`, drafts and scheduled posts show too
 * (labeled on their cards). The live site is rebuilt each morning by .github/workflows/scheduled-publish.yml,
 * so scheduled posts appear on their date.
 */
export async function getStories(filter?: (s: Story) => boolean): Promise<Story[]> {
  const today = todayInKC();
  const all = await getCollection('stories', (s) => import.meta.env.DEV || isLive(s, today));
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
