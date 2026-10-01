import { Metadata } from 'next';

import { Container } from 'Atoms/Container';
import { resumeVariants } from 'src/data/resumeVariants';
import { getResumeViewModel } from 'Utils/resume';

export const metadata: Metadata = {
	title: 'All Resume Formats',
	description: 'Every resume format, one after another, for quick comparison.',
};

export default function ResumeAllPage() {
	const data = getResumeViewModel();

	return (
		<>
			<Container className="pt-14 print:hidden md:pt-20">
				<h1 className="text-title font-bold">All resume layouts</h1>
				<p className="mt-6 max-w-measure text-lg">
					Every layout, one after another. Each starts on a new page when
					printed.
				</p>
			</Container>

			{resumeVariants.map(({ slug, label, Component }, index) => (
				<div
					key={slug}
					className={
						index < resumeVariants.length - 1 ? 'break-after-page' : undefined
					}
				>
					<Container>
						<h2 className="mb-4 mt-16 text-heading font-bold print:hidden">
							{label}
						</h2>
					</Container>
					<Component data={data} />
				</div>
			))}
		</>
	);
}
