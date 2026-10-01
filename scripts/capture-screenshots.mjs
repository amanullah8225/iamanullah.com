/**
 * Captures a fresh screenshot of each live project site into
 * public/assets/work/<slug>.jpg.
 *
 * Usage: node scripts/capture-screenshots.mjs [slug ...]
 *
 * These are pictures of the client sites as they look today, not of the
 * shipped work, so swap them for real project screenshots when you have them.
 */
import puppeteer from 'puppeteer-core';

import { findChrome } from './lib/chrome.mjs';

// removeOverlays drops fixed elements covering most of the viewport, such as
// a location picker. Leave it off for sites whose hero is itself fixed.
const TARGETS = {
	'uideck-pagebuilder-template-editor': { url: 'https://uideck.com/' },
	'axisbd-frontend-development': { url: 'https://axisbd.com/' },
	'bengal-meat-qurbani-campaign': {
		url: 'https://bengalmeat.com/qurbani/',
		removeOverlays: true,
		wait: 15000,
	},
	'ace-advisory-frontend-development': {
		url: 'https://aceadvisory.biz/',
		wait: 12000,
	},
};

const only = process.argv.slice(2);
const browser = await puppeteer.launch({
	executablePath: await findChrome(),
	headless: true,
});

try {
	for (const [slug, { url, removeOverlays, wait = 4000 }] of Object.entries(
		TARGETS
	)) {
		if (only.length && !only.includes(slug)) continue;
		const page = await browser.newPage();
		await page.setViewport({ width: 1440, height: 900 });
		try {
			await page.goto(url, { waitUntil: 'networkidle2', timeout: 45000 });
			await new Promise((resolve) => setTimeout(resolve, wait));
			if (removeOverlays) {
				await page.evaluate(() => {
				const area = window.innerWidth * window.innerHeight;
				for (const el of document.querySelectorAll('body *')) {
					const style = getComputedStyle(el);
					if (style.position !== 'fixed') continue;
					const rect = el.getBoundingClientRect();
					if (rect.width * rect.height > area * 0.3) el.remove();
				}
				document.body.style.overflow = 'auto';
				});
			}
			await new Promise((resolve) => setTimeout(resolve, 500));
			await page.screenshot({
				path: `public/assets/work/${slug}.jpg`,
				type: 'jpeg',
				quality: 82,
			});
			console.log(`captured ${slug}`);
		} catch (error) {
			console.error(`failed ${slug}: ${error.message}`);
		} finally {
			await page.close();
		}
	}
} finally {
	await browser.close();
}
