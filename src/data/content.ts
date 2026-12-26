import { getCollection } from 'astro:content';

type Name = 'blog' | 'projects';

/** Entries that may be shown: everything in development, no drafts in a build. Newest first. */
export async function published<C extends Name>(name: C) {
  const entries = await getCollection(name, ({ data }) => import.meta.env.DEV || !data.draft);
  return entries.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
