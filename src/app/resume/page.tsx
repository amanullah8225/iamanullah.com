import { Metadata } from 'next';
import Link from 'next/link';

import { Button } from 'Atoms/Button';
import { Container } from 'Atoms/Container';
import { cvDownload } from 'src/data/site';
import { resumeVariants } from 'src/data/resumeVariants';

export const metadata: Metadata = {
	title: 'Resume',
	description:
		"The same resume, presented in several layouts. Pick whichever fits where you're sending it.",
	alternates: { canonical: '/resume' },
};

export default function ResumeIndexPage() {
	return (
		<Container className="pt-14 md:pt-20">
			<h1 className="text-title font-bold">Resume</h1>
			<p className="mt-6 max-w-measure text-lg">
				Every layout below is built from the same resume data as this site. Pick
				whichever reads best for where it&apos;s going, or download the PDF I
				send most often.
			</p>
			<div className="mt-8 flex flex-wrap gap-3">
				<Button
					href={cvDownload.href}
					download={cvDownload.filename}
					variant="primary"
				>
					Download CV
				</Button>
				<Button href="/resume-all">Compare all layouts</Button>
			</div>

			<ul className="mt-16 max-w-4xl divide-y divide-line border-y border-line">
				{resumeVariants.map((variant) => (
					<li key={variant.slug}>
						<Link
							href={`/resume/${variant.slug}`}
							className="group grid gap-1 py-6 sm:grid-cols-[14rem_minmax(0,1fr)] sm:gap-8"
						>
							<span className="font-bold decoration-accent decoration-2 underline-offset-4 group-hover:underline">
								{variant.label}
							</span>
							<span className="text-muted">{variant.description}</span>
						</Link>
					</li>
				))}
			</ul>
		</Container>
	);
}
