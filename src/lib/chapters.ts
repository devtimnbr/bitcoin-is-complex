import { getCollection, type CollectionEntry } from 'astro:content';

export type Chapter = CollectionEntry<'infoPages'>;

/** All chapters in reading order. */
export async function getChapters(): Promise<Chapter[]> {
	const entries = await getCollection('infoPages');
	return entries.sort((a, b) => a.data.order - b.data.order);
}

/** Rough reading time in minutes at ~220 words per minute. */
export function readingTime(body: string | undefined): number {
	const words = (body ?? '').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
	return Math.max(1, Math.round(words / 220));
}

export const pad = (n: number) => String(n).padStart(2, '0');
