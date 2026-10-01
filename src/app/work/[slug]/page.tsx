import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { Container } from 'Atoms/Container';

import { getProject, projects } from '../../../data/work';

export const dynamicParams = false;

type Params = { slug: string };

export function generateStaticParams(): Params[] {
	return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
	params,
}: {
	params: Promise<Params>;
}): Promise<Metadata> {
	const { slug } = await params;
	const project = getProject(slug);
	if (!project) return {};

	return {
		title: project.title,
		description: project.seoDescription,
		alternates: { canonical: `/work/${slug}` },
		openGraph:
			project.cover.kind === 'placeholder'
				? undefined
				: {
						images: [{ url: project.cover.src }],
				  },
	};
}

export default async function ProjectPage({
	params,
}: {
	params: Promise<Params>;
}) {
	const { slug } = await params;
	const project = getProject(slug);
	if (!project) notFound();

	const index = projects.indexOf(project);
	const previous = projects[index - 1];
	const next = projects[index + 1];
	const { cover } = project;

	const facts: Array<[string, React.ReactNode]> = [
		['Client', project.client.name],
		...(project.period ? [['When', project.period] as [string, string]] : []),
		...(project.projectUrl
			? [
					[
						'Live site',
						<a
							key="url"
							href={project.projectUrl}
							target="_blank"
							rel="noopener noreferrer"
							className="link break-all"
						>
							{project.projectUrl.replace(/^https?:\/\/(www\.)?/, '')}
						</a>,
					] as [string, React.ReactNode],
			  ]
			: []),
		['Stack', project.technologies.join(', ')],
	];

	return (
		<Container className="pb-10 pt-10 md:pt-16">
			<p>
				<Link
					href="/work"
					className="text-muted transition-colors hover:text-ink"
				>
					All work
				</Link>
			</p>
			<h1 className="mt-6 max-w-[22ch] text-title font-bold">
				{project.title}
			</h1>
			<p className="mt-6 max-w-measure text-lg md:text-xl">{project.outcome}</p>

			<dl className="mt-10 flex max-w-5xl flex-wrap gap-x-14 gap-y-6">
				{facts.map(([term, detail]) => (
					<div key={term} className={term === 'Stack' ? 'max-w-md' : undefined}>
						<dt className="text-sm text-muted">{term}</dt>
						<dd className="mt-1">{detail}</dd>
					</div>
				))}
			</dl>

			<figure className="mt-12">
				<div className="overflow-hidden rounded-md border border-line bg-surface">
					<Image
						src={cover.src}
						width={cover.width}
						height={cover.height}
						alt={
							cover.kind === 'placeholder'
								? `Placeholder until a ${project.client.name} screenshot is added`
								: `Screenshot of the ${project.client.name} website`
						}
						sizes="(min-width: 1216px) 1136px, 100vw"
						priority
						className={
							cover.kind === 'placeholder'
								? 'w-full dark:opacity-80 dark:hue-rotate-180 dark:invert'
								: 'w-full'
						}
					/>
				</div>
				{cover.caption && (
					<figcaption className="mt-3 text-sm text-muted">
						{cover.caption}
					</figcaption>
				)}
			</figure>

			<div
				className="prose mt-14 [&_br]:hidden"
				dangerouslySetInnerHTML={{ __html: project.content }}
			/>

			{project.gallery && project.gallery.length > 0 && (
				<div className="mt-14 grid gap-6 sm:grid-cols-2">
					{project.gallery.map((src) => (
						<div
							key={src}
							className="overflow-hidden rounded-md border border-line bg-surface"
						>
							<Image
								src={src}
								width={1200}
								height={700}
								alt={`Another view of the ${project.client.name} website`}
								sizes="(min-width: 640px) 50vw, 100vw"
								className="w-full"
							/>
						</div>
					))}
				</div>
			)}

			<nav
				aria-label="More projects"
				className="mt-20 grid gap-6 border-t border-line pt-8 sm:grid-cols-2"
			>
				{previous ? (
					<Link href={`/work/${previous.slug}`} className="group">
						<span className="block text-sm text-muted">Previous project</span>
						<span className="mt-1 block font-bold group-hover:underline">
							{previous.client.name}
						</span>
					</Link>
				) : (
					<span />
				)}
				{next && (
					<Link href={`/work/${next.slug}`} className="group sm:text-right">
						<span className="block text-sm text-muted">Next project</span>
						<span className="mt-1 block font-bold group-hover:underline">
							{next.client.name}
						</span>
					</Link>
				)}
			</nav>
		</Container>
	);
}
