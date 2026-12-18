import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const infoPages = defineCollection({
	loader: glob({ pattern: '*.md', base: './src/content/infoPages' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			subtitle: z.string(),
			description: z.string(),
			teaser: z.string(),
			order: z.number(),
			heroImg: image(),
			heroImgAlt: z.string(),
			heroImgSrc: z.url(),
		}),
});

export const collections = { infoPages };
