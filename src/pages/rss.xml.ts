import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../data/site';

export async function GET(context: APIContext) {
  const entries = (await getCollection('notes', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );

  return rss({
    title: `${SITE.handle} — Notes`,
    description: SITE.description,
    site: context.site ?? SITE.url,
    items: entries.map((entry) => ({
      title: entry.data.title,
      pubDate: entry.data.date,
      description: entry.data.description,
      categories: entry.data.tags,
      link: `/notes/${entry.id}/`,
    })),
    customData: '<language>en-us</language>',
  });
}
