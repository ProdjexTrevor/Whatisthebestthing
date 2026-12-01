import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getStories } from '../lib/stories';
import { site } from '../site.config';

export async function GET(context: APIContext) {
  const stories = await getStories();
  return rss({
    title: site.title,
    description: site.description,
    site: context.site!,
    items: stories.map((s) => ({
      title: s.data.title,
      description: s.data.description ?? s.data.dek,
      pubDate: s.data.date,
      link: `/read/${s.id}/`,
    })),
  });
}
