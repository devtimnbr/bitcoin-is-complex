// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import robots from 'astro-robots';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
	site: 'https://bitcoin-is-complex.com',
	output: 'static',
	integrations: [sitemap(), robots()],
	vite: {
		plugins: [tailwindcss()],
	},
});
