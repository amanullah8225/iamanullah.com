const { fontFamily } = require('tailwindcss/defaultTheme');

// Colors are CSS variables (see src/styles/index.css) so one class works in
// both themes: `text-ink` is navy on paper in light mode and pale on deep
// blue-grey in dark mode.
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

module.exports = {
	content: [
		'./src/app/**/*.tsx',
		'./src/components/**/*.tsx',
		'./src/data/**/*.tsx',
		'./src/utils/**/*.tsx',
	],
	darkMode: 'class',
	theme: {
		extend: {
			colors: {
				paper: token('paper'),
				surface: token('surface'),
				ink: token('ink'),
				muted: token('muted'),
				line: token('line'),
				accent: token('accent'),
				'accent-soft': token('accent-soft'),
			},
			fontFamily: {
				sans: ['var(--font-basier)', ...fontFamily.sans],
			},
			fontSize: {
				// Display sizes scale with the viewport between a phone and a
				// wide desktop. Tight leading and negative tracking keep the
				// big set lines reading as one block.
				display: [
					'clamp(2.6rem, 1.4rem + 5.6vw, 5.75rem)',
					{ lineHeight: '0.98', letterSpacing: '-0.035em' },
				],
				title: [
					'clamp(2rem, 1.3rem + 3vw, 3.5rem)',
					{ lineHeight: '1.04', letterSpacing: '-0.03em' },
				],
				heading: [
					'clamp(1.4rem, 1.15rem + 1vw, 1.875rem)',
					{ lineHeight: '1.15', letterSpacing: '-0.02em' },
				],
			},
			maxWidth: {
				page: '76rem',
				measure: '62ch',
			},
			gridTemplateColumns: {
				// Section name on the left, content on the right.
				sheet: '13rem minmax(0, 1fr)',
			},
			keyframes: {
				grow: {
					from: { transform: 'scaleX(0)' },
					to: { transform: 'scaleX(1)' },
				},
			},
			animation: {
				grow: 'grow 900ms cubic-bezier(0.2, 0.7, 0.2, 1) both',
			},
			typography: {
				DEFAULT: {
					css: {
						'--tw-prose-body': 'rgb(var(--ink) / 0.88)',
						'--tw-prose-headings': 'rgb(var(--ink))',
						'--tw-prose-bold': 'rgb(var(--ink))',
						'--tw-prose-links': 'rgb(var(--accent))',
						'--tw-prose-bullets': 'rgb(var(--muted))',
						'--tw-prose-hr': 'rgb(var(--line))',
						maxWidth: '62ch',
						fontSize: '1.0625rem',
						lineHeight: '1.65',
					},
				},
			},
		},
	},
	plugins: [require('@tailwindcss/typography')],
};
