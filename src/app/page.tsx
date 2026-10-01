import { Metadata } from 'next';
import Link from 'next/link';

import { Button } from 'Atoms/Button';
import { CareerTimeline } from 'Organisms/CareerTimeline';
import { CaseStudy } from 'Molecules/CaseStudy';
import { Container } from 'Atoms/Container';
import { Section } from 'Atoms/Section';

import data from '../data/aman_ullah_resume_data';
import { contactLinks, cvDownload } from '../data/site';
import { currentJob, featuredProjects, jobs, projects } from '../data/work';

export const metadata: Metadata = {
	title: { absolute: data.textContent.homePage.title },
	description: data.textContent.homePage.description,
};

export default function HomePage() {
	const { hero } = data.textContent;

	return (
		<Container>
			<section className="pb-10 pt-14 md:pb-16 md:pt-24">
				<h1 className="max-w-[15ch] text-display font-bold">{hero.headline}</h1>
				<p className="mt-8 max-w-measure text-lg md:text-xl">{hero.intro}</p>
				<div className="mt-10 flex flex-wrap gap-3">
					<Button href={`mailto:${data.basics.email}`} variant="primary">
						Email me
					</Button>
					<Button href={cvDownload.href} download={cvDownload.filename}>
						Download CV
					</Button>
				</div>
			</section>

			<Section title="Career" id="career">
				<CareerTimeline
					roles={jobs.map((job) => ({
						company: job.company.name,
						jobTitle: job.jobTitle,
						startDate: job.startDate,
						endDate: job.endDate,
					}))}
				/>
				<p className="mt-6">
					<Link href="/about#experience" className="link">
						Read what I did in each role
					</Link>
				</p>
			</Section>

			<Section title="Selected work" id="work">
				<div className="grid gap-x-8 gap-y-14 sm:grid-cols-2">
					{featuredProjects.map((project, index) => (
						<div
							key={project.slug}
							className={index === 0 ? 'sm:col-span-2' : undefined}
						>
							<CaseStudy {...project} priority={index === 0} />
						</div>
					))}
				</div>
				<p className="mt-10">
					<Link href="/work" className="link">
						See all {projects.length} projects
					</Link>
				</p>
			</Section>

			{currentJob && (
				<Section title="Right now" id="now">
					<p className="text-heading font-bold">
						{currentJob.jobTitle} at {currentJob.company.name}
					</p>
					<ul className="mt-5 max-w-measure list-disc space-y-1.5 pl-5 marker:text-muted">
						{currentJob.summary
							.filter((line) => !line.hidden)
							.slice(0, 4)
							.map((line) => (
								<li key={line.text}>{line.text}</li>
							))}
					</ul>
				</Section>
			)}

			<Section title="Get in touch" id="contact">
				<a
					href={`mailto:${data.basics.email}`}
					className="link text-[clamp(1.35rem,6.2vw,3.5rem)] font-bold leading-tight tracking-tight"
				>
					{data.basics.email}
				</a>
				<ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-muted">
					{contactLinks
						.filter((link) => link.label !== 'Email')
						.map(({ label, href }) => (
							<li key={label}>
								<a
									href={href}
									target="_blank"
									rel="noopener noreferrer"
									className="transition-colors hover:text-ink"
								>
									{label}
								</a>
							</li>
						))}
				</ul>
			</Section>
		</Container>
	);
}
