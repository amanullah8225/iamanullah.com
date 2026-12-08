/**
 * Renders every resume layout to public/downloads/aman-ullah-resume-<slug>.pdf.
 *
 * Usage:
 *   pnpm build && pnpm resume:pdf
 *
 * The script serves the static export in `out/` with `wrangler dev` on a
 * spare port, prints each /resume/<slug>
 * page with a local Chrome, then stops the server. Set BASE_URL to print from
 * a server that is already running instead. Run it again whenever the resume
 * data changes, and commit the PDFs.
 */
import { spawn } from 'node:child_process';
import { mkdir, readFile } from 'node:fs/promises';

import puppeteer from 'puppeteer-core';

import { findChrome } from './lib/chrome.mjs';

const PORT = 3123;
const PAGE_WIDTH = 900;
const MARGIN = 32;
const OUT_DIR = 'public/downloads';

// Read slugs from the source so this list never drifts from the site.
const variantsSource = await readFile('src/data/resumeVariants.tsx', 'utf8');
const slugs = [...variantsSource.matchAll(/slug:\s*'([^']+)'/g)].map(
	(match) => match[1]
);

const waitForServer = async (url, timeoutMs = 60000) => {
	const started = Date.now();
	while (Date.now() - started < timeoutMs) {
		try {
			const response = await fetch(url);
			if (response.ok) return;
		} catch {
			// not up yet
		}
		await new Promise((resolve) => setTimeout(resolve, 500));
	}
	throw new Error(`Server at ${url} did not start within ${timeoutMs}ms`);
};

let server;
let baseUrl = process.env.BASE_URL;
if (!baseUrl) {
	baseUrl = `http://localhost:${PORT}`;
	server = spawn('pnpm', ['exec', 'wrangler', 'dev', '--port', String(PORT)], {
		stdio: 'ignore',
	});
	await waitForServer(`${baseUrl}/resume`);
}

await mkdir(OUT_DIR, { recursive: true });
const browser = await puppeteer.launch({
	executablePath: await findChrome(),
	headless: true,
});

try {
	for (const slug of slugs) {
		const page = await browser.newPage();
		// Measure at the printable width (page minus margins); measuring at the
		// full page width under-counts the height and clips the last section.
		await page.setViewport({ width: PAGE_WIDTH - MARGIN * 2, height: 1200 });
		await page.goto(`${baseUrl}/resume/${slug}`, { waitUntil: 'networkidle0' });
		await page.emulateMediaType('print');
		const contentHeight = await page.evaluate(() =>
			Math.ceil(document.documentElement.getBoundingClientRect().height)
		);
		// One tall page per layout, so nothing splits across a page break.
		await page.pdf({
			path: `${OUT_DIR}/aman-ullah-resume-${slug}.pdf`,
			width: `${PAGE_WIDTH}px`,
			height: `${contentHeight + MARGIN * 2 + 8}px`,
			printBackground: true,
			margin: {
				top: `${MARGIN}px`,
				bottom: `${MARGIN}px`,
				left: `${MARGIN}px`,
				right: `${MARGIN}px`,
			},
			pageRanges: '1',
		});
		await page.close();
		console.log(`wrote ${OUT_DIR}/aman-ullah-resume-${slug}.pdf`);
	}
} finally {
	await browser.close();
	server?.kill();
}
