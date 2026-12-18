import { readFile } from 'node:fs/promises';
import path from 'node:path';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import sharp from 'sharp';

import { OG_HEIGHT, OG_WIDTH } from './og-meta';

const C = {
	ink: '#0b0b0d',
	fg: '#ededf0',
	fg2: '#b4b5bd',
	muted: '#7f818c',
	line: '#24252c',
	btc: '#f7931a',
};

const font = (pkg: string, file: string) => readFile(path.resolve('node_modules', pkg, 'files', file));

let fontsPromise: ReturnType<typeof loadFonts> | undefined;
async function loadFonts() {
	const [sans, sansBold, mono, serif] = await Promise.all([
		font('@fontsource/geist', 'geist-latin-400-normal.woff'),
		font('@fontsource/geist', 'geist-latin-600-normal.woff'),
		font('@fontsource/geist-mono', 'geist-mono-latin-400-normal.woff'),
		font('@fontsource/instrument-serif', 'instrument-serif-latin-400-italic.woff'),
	]);
	return [
		{ name: 'Geist', data: sans, weight: 400 as const, style: 'normal' as const },
		{ name: 'Geist', data: sansBold, weight: 600 as const, style: 'normal' as const },
		{ name: 'Geist Mono', data: mono, weight: 400 as const, style: 'normal' as const },
		{ name: 'Instrument Serif', data: serif, weight: 400 as const, style: 'italic' as const },
	];
}

type Node = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, ...children: unknown[]): Node => ({
	type,
	props: { style, children: children.length === 1 ? children[0] : children },
});

/** Reads an image from disk and returns a PNG data URI, cropped to the given box. */
async function imageDataUri(file: string, width: number, height: number, fit: 'cover' | 'inside') {
	const png = await sharp(path.resolve(file))
		.resize(width * 2, height * 2, { fit, withoutEnlargement: false })
		.png()
		.toBuffer();
	return `data:image/png;base64,${png.toString('base64')}`;
}

const bitcoinMark = (size: number) =>
	h(
		'div',
		{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: size, height: size, borderRadius: size, background: C.btc },
		{
			type: 'svg',
			props: {
				width: size * 0.5,
				height: size * 0.5,
				viewBox: '0 0 24 24',
				fill: C.ink,
				children: {
					type: 'path',
					props: {
						d: 'M17.06 11.57c.59-.69.94-1.59.94-2.57 0-1.86-1.27-3.43-3-3.87V3h-2v2h-2V3H9v2H6v2h2v10H6v2h3v2h2v-2h2v2h2v-2c2.21 0 4-1.79 4-4 0-1.45-.78-2.73-1.94-3.43ZM10 7h4c1.1 0 2 .9 2 2s-.9 2-2 2h-4V7Zm5 10h-5v-4h5c1.1 0 2 .9 2 2s-.9 2-2 2Z',
					},
				},
			},
		},
	);

export type OgCard = {
	eyebrow: string;
	title: string;
	/** Rendered in the orange serif accent. */
	accent: string;
	footer: string;
	imageFile: string;
	/** Round artwork (home) or framed rectangle (chapters). */
	imageShape: 'circle' | 'frame';
	/** Show the accent at title size (home headline). */
	bigAccent?: boolean;
};

const LEFT_W = 600;
const RIGHT_W = 1200 - 2 * 72 - LEFT_W; // 456

export async function renderOgImage(card: OgCard): Promise<Buffer> {
	fontsPromise ??= loadFonts();
	const fonts = await fontsPromise;

	const circle = card.imageShape === 'circle';
	const boxW = RIGHT_W;
	const boxH = OG_HEIGHT - 2 * 72;
	const inner = circle ? 440 : boxW - 48;
	const src = await imageDataUri(card.imageFile, inner, circle ? inner : boxH - 48, circle ? 'cover' : 'inside');
	const meta = circle ? undefined : await sharp(Buffer.from(src.split(',')[1], 'base64')).metadata();
	const imgW = circle ? inner : Math.round((meta!.width ?? 2) / 2);
	const imgH = circle ? inner : Math.round((meta!.height ?? 2) / 2);
	const titleSize = card.title.length > 12 ? 80 : 96;
	const accentSize = card.bigAccent ? 112 : 52;

	const tree = h(
		'div',
		{
			display: 'flex',
			width: OG_WIDTH,
			height: OG_HEIGHT,
			background: C.ink,
			backgroundImage: `radial-gradient(circle at 30% 20%, rgba(247,147,26,0.22), rgba(11,11,13,0) 60%)`,
			fontFamily: 'Geist',
			color: C.fg,
			padding: 72,
		},
		// Left column
		h(
			'div',
			{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: LEFT_W, height: boxH, paddingRight: 40 },
			h(
				'div',
				{ display: 'flex', alignItems: 'center', gap: 16 },
				bitcoinMark(44),
				h(
					'div',
					{ display: 'flex', fontFamily: 'Geist Mono', fontSize: 24 },
					'bitcoin',
					h('span', { color: C.muted }, '-is-'),
					'complex',
				),
			),
			h(
				'div',
				{ display: 'flex', flexDirection: 'column' },
				h('div', { display: 'flex', fontFamily: 'Geist Mono', fontSize: 22, letterSpacing: 1, color: C.btc, textTransform: 'uppercase' }, card.eyebrow),
				h('div', { display: 'flex', marginTop: 20, fontSize: titleSize, fontWeight: 600, letterSpacing: -3, lineHeight: 1 }, card.title),
				h('div', { display: 'flex', marginTop: 14, fontFamily: 'Instrument Serif', fontStyle: 'italic', fontSize: accentSize, lineHeight: card.bigAccent ? 1 : 1.15, color: C.btc }, card.accent),
			),
			h('div', { display: 'flex', fontFamily: 'Geist Mono', fontSize: 20, color: C.muted }, card.footer),
		),
		// Right column: artwork
		h(
			'div',
			{
				display: 'flex',
				alignItems: 'center',
				justifyContent: 'center',
				width: boxW,
				height: boxH,
				...(circle ? {} : { background: '#121216', border: `2px solid ${C.line}`, borderRadius: 28 }),
			},
			{
				type: 'img',
				props: {
					src,
					width: imgW,
					height: imgH,
					style: circle
						? { borderRadius: imgW, border: `2px solid ${C.line}`, boxShadow: '0 0 90px rgba(247,147,26,0.3)' }
						: { borderRadius: 14 },
				},
			},
		),
	);

	const svg = await satori(tree as Parameters<typeof satori>[0], { width: OG_WIDTH, height: OG_HEIGHT, fonts });
	const png = new Resvg(svg, { fitTo: { mode: 'width', value: OG_WIDTH } }).render().asPng();
	return sharp(png).jpeg({ quality: 88, mozjpeg: true, chromaSubsampling: '4:4:4' }).toBuffer();
}
