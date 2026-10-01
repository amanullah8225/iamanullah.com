import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { Button } from 'Atoms/Button';
import { Container } from 'Atoms/Container';
import {
	getResumeVariant,
	resumePdfPath,
	resumeVariants,
} from 'src/data/resumeVariants';
import { getResumeViewModel } from 'Utils/resume';

import { PrintButton } from './PrintButton';

export const dynamicParams = false;

type Params = { variant: string };

export function generateStaticParams(): Params[] {
	return resumeVariants.map((variant) => ({ variant: variant.slug }));
}

export async function generateMetadata({
	params,
}: {
	params: Promise<Params>;
}): Promise<Metadata> {
	const { variant: slug } = await params;
	const variant = getResumeVariant(slug);
	if (!variant) return {};

	const data = getResumeViewModel();
	return {
		title: `Resume (${variant.label})`,
		description: data.summary,
		alternates: { canonical: `/resume/${slug}` },
	};
}

export default async function ResumeVariantPage({
	params,
}: {
	params: Promise<Params>;
}) {
	const { variant: slug } = await params;
	const variant = getResumeVariant(slug);
	if (!variant) notFound();

	const data = getResumeViewModel();
	const { Component } = variant;

	return (
		<>
			<Container>
				<div className="flex flex-wrap items-center justify-between gap-4 pb-8 pt-6 print:hidden">
					<Link
						href="/resume"
						className="text-muted transition-colors hover:text-ink"
					>
						All layouts
					</Link>
					<div className="flex flex-wrap gap-3">
						<Button href={resumePdfPath(slug)} download variant="primary">
							Download PDF
						</Button>
						<PrintButton />
					</div>
				</div>
			</Container>
			<Component data={data} />
		</>
	);
}
