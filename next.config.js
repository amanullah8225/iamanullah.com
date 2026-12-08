/** @type {import('next').NextConfig} */
const nextConfig = {
	// Every page is static, so the site is exported to `out/` and served as
	// static assets by a Cloudflare Worker (see wrangler.jsonc).
	output: 'export',
	productionBrowserSourceMaps: process.env.NODE_ENV === 'production',
	webpack(config) {
		config.module.rules.push({
			// SVGs imported from code become React components.
			test: /\.svg$/,
			use: ['@svgr/webpack'],
		});

		return config;
	},
	images: {
		// A static export has no image optimisation server, so images are
		// served as they are in the repo.
		unoptimized: true,
	},
	// Redirects live in public/_redirects, which Cloudflare applies at the edge.
};

module.exports = nextConfig;
