/** @type {import('next').NextConfig} */
const nextConfig = {
	poweredByHeader: false,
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
		dangerouslyAllowSVG: true,
		contentDispositionType: 'attachment',
		contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
		qualities: [75, 100],
	},
	async redirects() {
		return [
			{
				source: '/case-studies-projects',
				destination: '/work',
				permanent: true,
			},
			{
				source: '/case-studies/:slug',
				destination: '/work/:slug',
				permanent: true,
			},
			{ source: '/uses', destination: '/stack', permanent: true },
		];
	},
};

module.exports = nextConfig;
