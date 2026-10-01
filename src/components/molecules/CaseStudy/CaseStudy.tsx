import classNames from 'classnames';
import { ICaseStudy } from '@types';
import Image from 'next/image';
import Link from 'next/link';

export interface CaseStudyProps
	extends Pick<
		ICaseStudy,
		'slug' | 'title' | 'client' | 'outcome' | 'technologies' | 'cover'
	> {
	/** Loads the image eagerly; use for cards visible on first paint. */
	priority?: boolean;
	headingLevel?: 'h2' | 'h3';
}

/** A project in a grid: screenshot, client, one-line outcome, stack. */
const CaseStudy = ({
	slug,
	title,
	client,
	outcome,
	technologies,
	cover,
	priority,
	headingLevel: Heading = 'h3',
}: CaseStudyProps) => {
	return (
		<article className="group relative flex flex-col">
			<div className="overflow-hidden rounded-md border border-line bg-surface">
				<Image
					src={cover.src}
					width={cover.width}
					height={cover.height}
					alt={
						cover.kind === 'placeholder'
							? ''
							: `Screenshot of the ${client.name} website`
					}
					sizes="(min-width: 1024px) 560px, (min-width: 640px) 50vw, 100vw"
					priority={priority}
					className={classNames(
						'aspect-[16/10] w-full object-cover object-top',
						// Placeholders are light grey; flip them so they sit quietly in dark mode.
						cover.kind === 'placeholder' &&
							'dark:opacity-80 dark:hue-rotate-180 dark:invert'
					)}
				/>
			</div>
			<Heading className="mt-4 text-heading font-bold">
				<Link
					href={`/work/${slug}`}
					className="decoration-accent decoration-2 underline-offset-4 after:absolute after:inset-0 after:content-[''] group-hover:underline"
				>
					<span className="sr-only">{title}: </span>
					{client.name}
				</Link>
			</Heading>
			<p className="mt-1 max-w-measure">{outcome}</p>
			<p className="mt-2 text-sm text-muted">{technologies.join(', ')}</p>
		</article>
	);
};

export { CaseStudy };
