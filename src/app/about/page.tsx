import { Metadata } from 'next';

import { Button } from 'Atoms/Button';
import { Container } from 'Atoms/Container';
import { Education } from 'Organisms/Education';
import { Section } from 'Atoms/Section';
import { WorkExperience } from 'Organisms/WorkExperience';

import data from '../../data/aman_ullah_resume_data';
import { cvDownload } from '../../data/site';
import { jobs } from '../../data/work';

export const metadata: Metadata = {
	title: 'About',
	description: data.basics.summary,
	alternates: { canonical: '/about' },
};

export default function AboutPage() {
	const [lead, ...rest] = data.textContent.about;

	return (
		<Container className="pt-14 md:pt-20">
			<h1 className="text-title font-bold">About</h1>
			<p className="mt-6 max-w-measure text-lg md:text-xl">{lead}</p>

			<Section title="Background" id="background">
				<div className="max-w-measure space-y-5">
					{rest.map((paragraph) => (
						<p key={paragraph}>{paragraph}</p>
					))}
				</div>
			</Section>

			<Section title="Experience" id="experience">
				<WorkExperience jobs={jobs} />
				<div className="mt-14">
					<Button href={cvDownload.href} download={cvDownload.filename}>
						Download CV as PDF
					</Button>
				</div>
			</Section>

			<Section title="Education" id="education">
				<Education education={data.education} />
			</Section>

			<Section title="Languages" id="languages">
				<ul className="space-y-1">
					{data.textContent.languages.map((language) => (
						<li key={language}>{language}</li>
					))}
				</ul>
			</Section>
		</Container>
	);
}
