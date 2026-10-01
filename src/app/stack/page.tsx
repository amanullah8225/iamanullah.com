import { Metadata } from 'next';

import { Container } from 'Atoms/Container';
import { Section } from 'Atoms/Section';

import { getStack } from '../../data/stack';

export const metadata: Metadata = {
	title: 'Stack',
	description:
		'The languages, frameworks and tools I work with, and which of my roles used each one.',
	alternates: { canonical: '/stack' },
};

export default function StackPage() {
	const { groups, roleCount } = getStack();

	return (
		<Container className="pt-14 md:pt-20">
			<h1 className="text-title font-bold">Stack</h1>
			<p className="mt-6 max-w-measure text-lg">
				The tools I work with, grouped by what they do. Each row shows how many
				of my {roleCount} roles used that tool, so the ones I&apos;ve relied on
				longest sit at the top.
			</p>

			{groups.map((group) => {
				const used = group.tools.filter((tool) => tool.companies.length > 0);
				const listedOnly = group.tools.filter(
					(tool) => tool.companies.length === 0
				);

				return (
					<Section key={group.title} title={group.title}>
						<ul className="max-w-2xl divide-y divide-line">
							{used.map((tool) => (
								<li
									key={tool.name}
									className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-1 py-3 sm:grid-cols-[12rem_minmax(0,1fr)_auto]"
								>
									<span className="font-bold">{tool.name}</span>
									<span
										className="col-span-2 row-start-2 flex gap-1 sm:col-span-1 sm:col-start-2 sm:row-start-1"
										aria-hidden="true"
									>
										{Array.from({ length: roleCount }, (_, index) => (
											<span
												key={index}
												className={
													index < tool.companies.length
														? 'h-2.5 w-5 rounded-[2px] bg-ink/75'
														: 'h-2.5 w-5 rounded-[2px] bg-line'
												}
											/>
										))}
									</span>
									<span
										className="text-right text-sm text-muted"
										title={tool.companies.join(', ')}
									>
										{tool.companies.length} of {roleCount} roles
									</span>
								</li>
							))}
						</ul>
						{listedOnly.length > 0 && (
							<p className="mt-4 text-muted">
								Also: {listedOnly.map((tool) => tool.name).join(', ')}
							</p>
						)}
					</Section>
				);
			})}
		</Container>
	);
}
