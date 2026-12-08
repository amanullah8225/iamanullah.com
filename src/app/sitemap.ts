import { MetadataRoute } from 'next';

import { projects } from '../data/work';
import { resumeVariants } from '../data/resumeVariants';
import { site_full_url } from '../data/aman_ullah_resume_data';

// Evaluated once per deploy (module load) so crawlers see a stable value
// rather than a fresh timestamp on every request.
// Required by the static export (output: 'export').
export const dynamic = 'force-static';

const LAST_MODIFIED = new Date();

export default function sitemap(): MetadataRoute.Sitemap {
	const entries: MetadataRoute.Sitemap = [
		{ url: `${site_full_url}/`, priority: 1.0 },
		{ url: `${site_full_url}/work`, priority: 0.9 },
		{ url: `${site_full_url}/about`, priority: 0.9 },
		{ url: `${site_full_url}/contact`, priority: 0.8 },
		{ url: `${site_full_url}/stack`, priority: 0.6 },
		{ url: `${site_full_url}/resume`, priority: 0.7 },
		{ url: `${site_full_url}/resume-all`, priority: 0.5 },
		...projects.map((project) => ({
			url: `${site_full_url}/work/${project.slug}`,
			priority: 0.7,
		})),
		...resumeVariants.map((variant) => ({
			url: `${site_full_url}/resume/${variant.slug}`,
			priority: 0.5,
		})),
	];

	return entries.map((entry) => ({ ...entry, lastModified: LAST_MODIFIED }));
}
