import { access } from 'node:fs/promises';

const CANDIDATES = [
	process.env.PUPPETEER_EXECUTABLE_PATH,
	'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
	'/usr/bin/google-chrome-stable',
	'/usr/bin/google-chrome',
	'/usr/bin/chromium-browser',
	'/usr/bin/chromium',
].filter(Boolean);

/** Returns the path of a locally installed Chrome, or throws. */
export async function findChrome() {
	for (const path of CANDIDATES) {
		try {
			await access(path);
			return path;
		} catch {
			// try the next candidate
		}
	}
	throw new Error(
		'No local Chrome found. Install Google Chrome or set PUPPETEER_EXECUTABLE_PATH.'
	);
}
