import classNames from 'classnames';
import { ReactNode } from 'react';

export interface SectionProps {
	title: string;
	id?: string;
	children: ReactNode;
	className?: string;
}

/**
 * A page section laid out like a CV: the section name sits in a narrow
 * left column on wide screens and above the content on small ones.
 */
const Section = ({ title, id, children, className }: SectionProps) => {
	const headingId = id ? `${id}-heading` : undefined;

	return (
		<section
			id={id}
			aria-labelledby={headingId}
			className={classNames(
				'grid gap-x-10 gap-y-5 py-12 md:grid-cols-sheet md:py-16',
				className
			)}
		>
			<h2
				id={headingId}
				className="text-lg text-muted md:sticky md:top-28 md:self-start"
			>
				{title}
			</h2>
			<div className="min-w-0">{children}</div>
		</section>
	);
};

export { Section };
