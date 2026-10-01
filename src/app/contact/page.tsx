import { Metadata } from 'next';

import { Button } from 'Atoms/Button';
import { Container } from 'Atoms/Container';
import { Section } from 'Atoms/Section';

import data from '../../data/aman_ullah_resume_data';
import { contactLinks, cvDownload } from '../../data/site';

export const metadata: Metadata = {
	title: 'Contact',
	description: `Email ${data.basics.name} or find him on LinkedIn and GitHub.`,
	alternates: { canonical: '/contact' },
};

export default function ContactPage() {
	return (
		<Container className="pt-14 md:pt-20">
			<h1 className="text-title font-bold">Contact</h1>
			<p className="mt-6 max-w-measure text-lg">
				Email is the quickest way to reach me. I&apos;m in Dhaka, on Bangladesh
				time (UTC+6), and I already work day to day with a team in the UK.
			</p>
			<p className="mt-10">
				<a
					href={`mailto:${data.basics.email}`}
					className="link text-[clamp(1.35rem,6.2vw,3.75rem)] font-bold leading-tight tracking-tight"
				>
					{data.basics.email}
				</a>
			</p>

			<Section title="Elsewhere">
				<dl className="max-w-2xl divide-y divide-line">
					{contactLinks
						.filter((link) => link.label !== 'Email')
						.map(({ label, href, text }) => (
							<div
								key={label}
								className="grid gap-1 py-3 sm:grid-cols-[10rem_minmax(0,1fr)]"
							>
								<dt className="text-muted">{label}</dt>
								<dd>
									<a
										href={href}
										target="_blank"
										rel="noopener noreferrer"
										className="link break-all"
									>
										{text}
									</a>
								</dd>
							</div>
						))}
				</dl>
			</Section>

			<Section title="Resume">
				<p className="max-w-measure">
					The resume comes in a few layouts, all built from the same data as
					this site.
				</p>
				<div className="mt-6 flex flex-wrap gap-3">
					<Button href={cvDownload.href} download={cvDownload.filename}>
						Download CV
					</Button>
					<Button href="/resume">See all formats</Button>
				</div>
			</Section>
		</Container>
	);
}
