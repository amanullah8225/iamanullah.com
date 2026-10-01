import { Metadata } from 'next';

import { Container } from 'Atoms/Container';

import { projects } from '../../data/work';
import { ProjectGrid } from './ProjectGrid';

export const metadata: Metadata = {
	title: 'Work',
	description: `${projects.length} projects from 2014 to now, from WordPress themes to travel booking platforms.`,
	alternates: { canonical: '/work' },
};

const FILTERS = ['React', 'Next.js', 'Node.js', 'React Native', 'WordPress'];

export default function WorkPage() {
	return (
		<Container className="pb-10 pt-14 md:pt-20">
			<h1 className="text-title font-bold">Work</h1>
			<p className="mt-5 max-w-measure text-lg">
				Projects from 2014 to now. The early ones are WordPress themes and
				hand-built sites for clients in Dhaka. The recent ones are booking
				platforms and the tooling around them.
			</p>
			<div className="mt-12">
				<ProjectGrid projects={projects} filters={FILTERS} />
			</div>
		</Container>
	);
}
