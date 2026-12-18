import { readFile } from 'node:fs/promises';
import path from 'node:path';
import type { APIRoute, GetStaticPaths } from 'astro';
import { renderOgImage, type OgCard } from '../../lib/og';
import { getChapters, pad, readingTime } from '../../lib/chapters';

/** Resolves the hero image file from the chapter's frontmatter. */
async function heroFile(mdFile: string) {
	const md = await readFile(path.resolve(mdFile), 'utf8');
	const rel = md.match(/^heroImg:\s*['"]?([^'"\n]+)['"]?\s*$/m)?.[1];
	if (!rel) throw new Error(`No heroImg in ${mdFile}`);
	return path.join(path.dirname(mdFile), rel);
}

export const getStaticPaths = (async () => {
	const chapters = await getChapters();
	const totalMinutes = chapters.reduce((sum, c) => sum + readingTime(c.body), 0);

	const home: OgCard = {
		eyebrow: 'A first look down the rabbit hole',
		title: 'Bitcoin is',
		accent: 'complex.',
		footer: `${chapters.length} chapters · ${totalMinutes} min · bitcoin-is-complex.com`,
		imageFile: 'src/images/down-the-rabbit-hole.webp',
		imageShape: 'circle',
		bigAccent: true,
	};

	const pages = await Promise.all(
		chapters.map(async (c) => ({
			params: { slug: c.id },
			props: {
				card: {
					eyebrow: `Chapter ${pad(c.data.order)} / ${pad(chapters.length)}`,
					title: c.data.title,
					accent: c.data.subtitle,
					footer: `${readingTime(c.body)} min read · bitcoin-is-complex.com`,
					imageFile: await heroFile(c.filePath!),
					imageShape: 'frame',
				} satisfies OgCard,
			},
		})),
	);

	return [{ params: { slug: 'home' }, props: { card: home } }, ...pages];
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
	const jpg = await renderOgImage((props as { card: OgCard }).card);
	return new Response(new Uint8Array(jpg), { headers: { 'Content-Type': 'image/jpeg' } });
};
