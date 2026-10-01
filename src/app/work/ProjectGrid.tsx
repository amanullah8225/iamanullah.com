'use client';

import classNames from 'classnames';
import { ICaseStudy } from '@types';
import { useState } from 'react';

import { CaseStudy } from 'Molecules/CaseStudy';

interface ProjectGridProps {
	projects: ICaseStudy[];
	filters: string[];
}

/** Treats "NextJS" and "Next.js" as the same thing when filtering. */
const normalise = (tech: string) => tech.toLowerCase().replace(/[^a-z]/g, '');

export function ProjectGrid({ projects, filters }: ProjectGridProps) {
	const [active, setActive] = useState<string | null>(null);

	const visible = active
		? projects.filter((project) =>
				project.technologies.some(
					(tech) => normalise(tech) === normalise(active)
				)
		  )
		: projects;

	const options: Array<[string | null, string]> = [
		[null, 'All'],
		...filters.map((filter): [string, string] => [filter, filter]),
	];

	return (
		<>
			<div
				role="group"
				aria-label="Filter projects by technology"
				className="flex flex-wrap gap-2"
			>
				{options.map(([value, label]) => (
					<button
						key={label}
						type="button"
						aria-pressed={active === value}
						onClick={() => setActive(value)}
						className={classNames(
							'rounded-md border px-3 py-1.5 transition-colors',
							active === value
								? 'border-ink bg-ink text-paper'
								: 'border-line text-muted hover:border-ink hover:text-ink'
						)}
					>
						{label}
					</button>
				))}
			</div>
			<p className="mt-4 text-sm text-muted" aria-live="polite">
				{active
					? `${visible.length} of ${projects.length} projects use ${active}.`
					: `${projects.length} projects.`}
			</p>
			<div className="mt-10 grid gap-x-8 gap-y-16 sm:grid-cols-2">
				{visible.map((project, index) => (
					<CaseStudy
						key={project.slug}
						{...project}
						headingLevel="h2"
						priority={index < 2}
					/>
				))}
			</div>
		</>
	);
}
